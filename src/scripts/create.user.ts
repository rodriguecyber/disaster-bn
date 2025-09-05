import User from "../models/user.model";

async function createUser() {


  try {
    const newUser = await User.create({
      username: 'testuser',
      uid: 'uid_123456',
      email: 'test@example.com',
      status: 'active',
      type: 'user',
    });

    console.log('✅ User created:', newUser);
  } catch (err) {
    console.error('❌ Error creating user:', err);
  } finally {
    process.exit(0); // Always exit after script runs
  }
}

export default createUser
