
import express, { json, urlencoded } from 'express';
import cors from "cors"
import countyRoutes from '../routes/county.routes.js';

const app = express();


app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']

}))

app.use(json());
app.use(urlencoded( {extended: true}));
app.use('/api', countyRoutes);



const PORT =process.env.PORT || 3000;

app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`)

});