const mongoose = require('mongoose');
const PricingPlan = require('./api/models/PricingPlan');
const connectDB = require('./api/config/database');
const dotenv = require('dotenv');

dotenv.config();

const debug = async () => {
    try {
        await connectDB();
        console.log('Connected to DB');

        const idToCheck = '695cbe9d50fdab072e7b7abb';
        console.log('Checking ID:', idToCheck);

        const plan = await PricingPlan.findById(idToCheck);
        console.log('Found specific plan:', plan);

        const allPlans = await PricingPlan.find({});
        console.log('All IDs in DB:', allPlans.map(p => p._id.toString()));

    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

debug();
