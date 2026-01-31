const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./api/models/User');
const connectDB = require('./api/config/database');

dotenv.config();

const checkUser = async () => {
    try {
        await connectDB();
        console.log('Connected to DB');

        const email = 'princeprajapati16904@gmail.com';
        const user = await User.findOne({ email });

        if (user) {
            console.log('User found:', user.email);
            console.log('Has reset token field?', user.schema.path('resetPasswordToken') ? 'Yes' : 'No (Mongoose schema might need reload)');
            console.log('Current fields:', Object.keys(user.toObject()));
        } else {
            console.log('User NOT found with email:', email);

            // List all users to see what's there
            const allUsers = await User.find().select('email');
            console.log('Available users:', allUsers.map(u => u.email));
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        mongoose.connection.close();
    }
};

checkUser();
