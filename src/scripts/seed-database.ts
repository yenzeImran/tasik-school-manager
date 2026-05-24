import { db } from '../db/client';
import { users, students, parentStudents, teachers, classes, classEnrollments, subjects, assignments, grades, attendance, achievements, notifications, reports, importLogs } from '../db/schema';
import bcrypt from 'bcryptjs';

async function seedDatabase() {
  console.log('🌱 Starting database seeding...');

  try {
    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    await db.insert(users).values({
      id: 'admin-001',
      email: 'admin@school.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      occupation: 'School Administrator',
    }).onConflictDoNothing();

    // Create teacher user
    const teacherPassword = await bcrypt.hash('teacher123', 10);
    await db.insert(users).values({
      id: 'teacher-001',
      email: 'teacher@school.com',
      password: teacherPassword,
      firstName: 'John',
      lastName: 'Teacher',
      role: 'teacher',
      occupation: 'Physics Teacher',
    }).onConflictDoNothing();

    // Create student user accounts
    const studentPassword = await bcrypt.hash('student123', 10);
    await db.insert(users).values([
      {
        id: 'student-user-001',
        email: 'john.doe@school.com',
        password: studentPassword,
        firstName: 'John',
        lastName: 'Doe',
        role: 'student',
        occupation: 'Student',
      },
      {
        id: 'student-user-002',
        email: 'jane.smith@school.com',
        password: studentPassword,
        firstName: 'Jane',
        lastName: 'Smith',
        role: 'student',
        occupation: 'Student',
      },
      {
        id: 'student-user-003',
        email: 'michael.johnson@school.com',
        password: studentPassword,
        firstName: 'Michael',
        lastName: 'Johnson',
        role: 'student',
        occupation: 'Student',
      },
    ]).onConflictDoNothing();

    // Create students
    await db.insert(students).values([
      {
        id: 'student-001',
        userId: 'student-user-001',
        regNo: 'STU-2024-001',
        firstName: 'John',
        lastName: 'Doe',
        gender: 'Male',
        classLevel: 'Grade 10',
        section: 'A',
      },
      {
        id: 'student-002',
        userId: 'student-user-002',
        regNo: 'STU-2024-002',
        firstName: 'Jane',
        lastName: 'Smith',
        gender: 'Female',
        classLevel: 'Grade 10',
        section: 'B',
      },
      {
        id: 'student-003',
        userId: 'student-user-003',
        regNo: 'STU-2024-003',
        firstName: 'Michael',
        lastName: 'Johnson',
        gender: 'Male',
        classLevel: 'Grade 9',
        section: 'A',
      },
    ]).onConflictDoNothing();

    // Create parent user
    const parentPassword = await bcrypt.hash('parent123', 10);
    await db.insert(users).values({
      id: 'parent-001',
      email: 'parent@example.com',
      password: parentPassword,
      firstName: 'Robert',
      lastName: 'Doe',
      role: 'parent',
      occupation: 'Parent',
      phone: '+1234567890',
    }).onConflictDoNothing();

    // Link parent to student
    await db.insert(parentStudents).values({
      parentId: 'parent-001',
      studentId: 'student-001',
      relationship: 'Father',
    }).onConflictDoNothing();

    // Create teacher record
    await db.insert(teachers).values({
      id: 'teacher-rec-001',
      userId: 'teacher-001',
      teacherId: 'TCH001',
      department: 'Science',
      specialization: 'Physics',
    }).onConflictDoNothing();

    // Create class
    await db.insert(classes).values({
      id: 'class-001',
      name: '10-A',
      level: 'Grade 10',
      section: 'A',
      teacherId: 'teacher-rec-001',
    }).onConflictDoNothing();

    // Enroll students in class
    await db.insert(classEnrollments).values([
      {
        classId: 'class-001',
        studentId: 'student-001',
      },
      {
        classId: 'class-001',
        studentId: 'student-002',
      },
    ]).onConflictDoNothing();

    // Create subject
    await db.insert(subjects).values({
      id: 'subject-001',
      name: 'Physics',
      code: 'PHY101',
      description: 'Basic Physics',
      teacherId: 'teacher-rec-001',
    }).onConflictDoNothing();

    console.log('✅ Database seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('Admin: admin@school.com / admin123');
    console.log('Teacher: teacher@school.com / teacher123');
    console.log('Parent: parent@example.com / parent123');
    console.log('Student 1: john.doe@school.com / student123');
    console.log('Student 2: jane.smith@school.com / student123');
    console.log('Student 3: michael.johnson@school.com / student123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase().then(() => {
  console.log('🎉 Seeding completed!');
  process.exit(0);
});
