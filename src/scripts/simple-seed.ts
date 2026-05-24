import { db } from '../db/client';
import { users, students, parentStudents, teachers, classes, classEnrollments, subjects } from '../db/schema';
import bcrypt from 'bcryptjs';

async function seedDatabase() {
  console.log('🌱 Starting database seeding...');
  console.log('📊 Database URL:', process.env.DATABASE_URL || 'Using default connection');

  try {
    // Test database connection first
    console.log('🔍 Testing database connection...');
    await db.select().from(users).limit(1);
    console.log('✅ Database connection successful!');

    // Create admin user
    console.log('👤 Creating admin user...');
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
    console.log('✅ Admin user created');

    // Create teacher user
    console.log('👨‍🏫 Creating teacher user...');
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
    console.log('✅ Teacher user created');

    // Create student user accounts
    console.log('👨‍🎓 Creating student users...');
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
    console.log('✅ Student users created');

    // Create students
    console.log('📚 Creating student records...');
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
    console.log('✅ Student records created');

    // Create parent user
    console.log('👨‍👩‍👧 Creating parent user...');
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
    console.log('✅ Parent user created');

    // Link parent to student
    console.log('🔗 Linking parent to student...');
    await db.insert(parentStudents).values({
      parentId: 'parent-001',
      studentId: 'student-001',
      relationship: 'Father',
    }).onConflictDoNothing();
    console.log('✅ Parent-student link created');

    // Create teacher record
    console.log('📝 Creating teacher record...');
    await db.insert(teachers).values({
      id: 'teacher-rec-001',
      userId: 'teacher-001',
      teacherId: 'T001',
      department: 'Science',
      specialization: 'Physics',
    }).onConflictDoNothing();
    console.log('✅ Teacher record created');

    // Create class
    console.log('🏫 Creating class...');
    await db.insert(classes).values({
      id: 'class-001',
      name: '10-A',
      level: 'Grade 10',
      section: 'A',
      teacherId: 'teacher-rec-001',
    }).onConflictDoNothing();
    console.log('✅ Class created');

    // Enroll students in class
    console.log('📋 Enrolling students in class...');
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
    console.log('✅ Students enrolled');

    // Create subject
    console.log('📖 Creating subject...');
    await db.insert(subjects).values({
      id: 'subject-001',
      name: 'Physics',
      code: 'PHY101',
      description: 'Basic Physics',
      teacherId: 'teacher-rec-001',
    }).onConflictDoNothing();
    console.log('✅ Subject created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('Admin: admin@school.com / admin123');
    console.log('Teacher: teacher@school.com / teacher123');
    console.log('Parent: parent@example.com / parent123');
    console.log('Student 1: john.doe@school.com / student123');
    console.log('Student 2: jane.smith@school.com / student123');
    console.log('Student 3: michael.johnson@school.com / student123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
      if ('cause' in error) {
        console.error('Cause:', (error as any).cause);
      }
    }
    process.exit(1);
  }
}

seedDatabase().then(() => {
  console.log('🎉 Seeding completed!');
  process.exit(0);
}).catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
