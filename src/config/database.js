import mongoose from 'mongoose';

const connectDatabase = async () => {
    try {
        const conn = await mongoose.connect("mongodb+srv://irfan:2PkjkI1a04X89q6F@cluster0.k8cbwqg.mongodb.net/shop-kart");
        console.log(`MongoDB Connected: ${conn.connection.host}`)
    } catch (error) {
        console.log(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
}

export default connectDatabase;