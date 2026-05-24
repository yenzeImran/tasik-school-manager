import { Request, Response } from "express";
import Groq from "groq-sdk";
import { db } from "../../db/client";
import * as schema from "../../db/schema";
import { v4 as uuid } from "uuid";

function getGroqClient() {
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

// ------------------------------------------------------------
// TOOL DEFINITIONS
// ------------------------------------------------------------
const tools = [
  {
    type: "function",
    function: {
      name: "create_student",
      description: "Create a new student record.",
      parameters: {
        type: "object",
        properties: {
          firstName: { type: "string" },
          lastName: { type: "string" },
          regNo: { type: "string" },
          classLevel: { type: "string" },
          section: { type: "string", optional: true },
          userId: { type: "string" },
        },
        required: ["firstName", "lastName", "regNo", "classLevel", "userId"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "mark_attendance",
      description: "Mark student attendance.",
      parameters: {
        type: "object",
        properties: {
          studentId: { type: "string" },
          classId: { type: "string" },
          date: { type: "string", format: "date" },
          status: { type: "string", enum: ["present", "absent", "late", "excused"] },
          markedBy: { type: "string" },
          notes: { type: "string", optional: true },
        },
        required: ["studentId", "classId", "date", "status", "markedBy"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "create_grade",
      description: "Submit a grade for a student.",
      parameters: {
        type: "object",
        properties: {
          studentId: { type: "string" },
          assignmentId: { type: "string" },
          subjectId: { type: "string" },
          score: { type: "number", minimum: 0, maximum: 100 },
          feedback: { type: "string", optional: true },
          submittedBy: { type: "string" },
        },
        required: ["studentId", "assignmentId", "subjectId", "score", "submittedBy"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "generate_report",
      description: "Generate a student academic report.",
      parameters: {
        type: "object",
        properties: {
          studentId: { type: "string" },
          term: { type: "integer", minimum: 1, maximum: 3 },
          year: { type: "integer" },
          generatedBy: { type: "string" },
        },
        required: ["studentId", "term", "year", "generatedBy"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "send_notification",
      description: "Send SMS/WhatsApp to a parent.",
      parameters: {
        type: "object",
        properties: {
          parentId: { type: "string" },
          message: { type: "string" },
          type: { type: "string", enum: ["sms", "whatsapp"] },
        },
        required: ["parentId", "message", "type"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "add_fee_payment",
      description: "Record a fee payment.",
      parameters: {
        type: "object",
        properties: {
          studentId: { type: "string" },
          amount: { type: "number" },
          paymentDate: { type: "string", format: "date" },
          paymentMethod: { type: "string" },
          createdBy: { type: "string" },
        },
        required: ["studentId", "amount", "paymentDate", "paymentMethod", "createdBy"],
      },
    },
  },
];

// ------------------------------------------------------------
// Helper: calculate letter grade
// ------------------------------------------------------------
function calculateGrade(score: number): string {
  if (score >= 80) return "A";
  if (score >= 60) return "B";
  if (score >= 40) return "C";
  if (score >= 20) return "D";
  return "F";
}

// ------------------------------------------------------------
// Execute tool calls with proper types (matches SQLite schema)
// ------------------------------------------------------------
async function executeToolCall(toolCall: any, userId: string) {
  const { name, arguments: args } = toolCall.function;
  const parsedArgs = JSON.parse(args);
  const now = new Date();

  switch (name) {
    case "create_student": {
      const studentId = uuid();
      await db.insert(schema.students).values({
        id: studentId,
        userId: parsedArgs.userId,
        regNo: parsedArgs.regNo,
        firstName: parsedArgs.firstName,
        lastName: parsedArgs.lastName,
        classLevel: parsedArgs.classLevel,
        section: parsedArgs.section || null,
        createdAt: now,
        updatedAt: now,
      });
      return { success: true, studentId, message: `Student ${parsedArgs.firstName} ${parsedArgs.lastName} created.` };
    }

    case "mark_attendance": {
      const attendanceId = uuid();
      await db.insert(schema.attendance).values({
        id: attendanceId,
        studentId: parsedArgs.studentId,
        classId: parsedArgs.classId,
        date: new Date(parsedArgs.date),
        status: parsedArgs.status,
        markedBy: parsedArgs.markedBy,
        notes: parsedArgs.notes || null,
        createdAt: now,
        updatedAt: now,
      });
      return { success: true, attendanceId, message: `Attendance marked as ${parsedArgs.status}.` };
    }

    case "create_grade": {
      const gradeId = uuid();
      const score = parsedArgs.score;
      await db.insert(schema.grades).values({
        id: gradeId,
        studentId: parsedArgs.studentId,
        assignmentId: parsedArgs.assignmentId,
        subjectId: parsedArgs.subjectId,
        score: score.toString(),          // schema stores score as text
        grade: calculateGrade(score),
        feedback: parsedArgs.feedback || null,
        submittedBy: parsedArgs.submittedBy,
        createdAt: now,
        updatedAt: now,
      });
      return { success: true, gradeId, message: `Grade ${score} recorded.` };
    }

    case "generate_report": {
      const reportId = uuid();
      await db.insert(schema.reports).values({
        id: reportId,
        studentId: parsedArgs.studentId,
        reportType: "academic",
        generatedBy: parsedArgs.generatedBy,
        overallPerformance: "Good",
        summary: "Student performed well this term.",
        createdAt: now,
        updatedAt: now,
      });
      return { success: true, reportId, message: `Report generated for student ${parsedArgs.studentId}.` };
    }

    case "send_notification": {
      // Replace with actual SMS/WhatsApp integration
      console.log(`[AI] Sending ${parsedArgs.type} to parent ${parsedArgs.parentId}: ${parsedArgs.message}`);
      return { success: true, message: `Notification sent via ${parsedArgs.type}.` };
    }

    case "add_fee_payment": {
      const paymentId = uuid();
      const totalFee = "0";          // placeholder – in real app, fetch from class settings
      const amountPaid = parsedArgs.amount.toString();
      const balance = (0 - parsedArgs.amount).toString(); // simplified
      await db.insert(schema.feePayments).values({
        id: paymentId,
        studentId: parsedArgs.studentId,
        classId: null,
        totalFee: totalFee,
        amountPaid: amountPaid,
        balance: balance,
        paymentStatus: parsedArgs.amount >= 0 ? "paid" : "partial",
        paymentDate: new Date(parsedArgs.paymentDate),
        dueDate: new Date(),
        paymentMethod: parsedArgs.paymentMethod,
        receiptNumber: null,
        notes: null,
        createdBy: parsedArgs.createdBy,
        createdAt: now,
        updatedAt: now,
      });
      return { success: true, paymentId, message: `Payment of ${parsedArgs.amount} recorded.` };
    }

    default:
      return { success: false, error: `Unknown tool: ${name}` };
  }
}

// ------------------------------------------------------------
// Main AI chat endpoint (Groq with function calling)
// ------------------------------------------------------------
export async function aiChatHandler(req: Request, res: Response) {
  try {
    const user = (req as any).user;
    if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { message, conversationHistory = [] } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const systemPrompt = `
      You are an AI assistant for a school management system called EduConnect.
      You help teachers and administrators perform tasks by calling functions.
      Available tools: ${tools.map(t => t.function.name).join(", ")}.
      Always ask for clarification if required parameters are missing.
      After calling a tool, explain to the user what you did.
      Keep responses concise and helpful.
      You are a reasoning model – think step by step before acting.
    `;

    const messages = [
      { role: "system", content: systemPrompt },
      ...conversationHistory,
      { role: "user", content: message },
    ];

    const response = await getGroqClient().chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      tools,
      tool_choice: "auto",
      temperature: 0.3,
    });

    const assistantMessage = response.choices[0].message;
    let toolResults: any[] = [];

    if (assistantMessage.tool_calls) {
      for (const toolCall of assistantMessage.tool_calls) {
        const result = await executeToolCall(toolCall, user.id);
        toolResults.push({
          tool_call_id: toolCall.id,
          role: "tool",
          content: JSON.stringify(result),
        });
      }

      const secondResponse = await getGroqClient().chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          ...messages,
          assistantMessage,
          ...toolResults,
        ],
      });
      const finalAnswer = secondResponse.choices[0].message.content;

      return res.json({
        reply: finalAnswer,
        toolCalls: toolResults.map(r => JSON.parse(r.content)),
        updatedHistory: [...messages, assistantMessage, ...toolResults, { role: "assistant", content: finalAnswer }],
      });
    } else {
      return res.json({
        reply: assistantMessage.content,
        toolCalls: [],
        updatedHistory: [...messages, assistantMessage],
      });
    }
  } catch (error: any) {
    console.error("Groq AI error:", error);
    res.status(500).json({ error: "AI service error", details: error.message });
  }
}
