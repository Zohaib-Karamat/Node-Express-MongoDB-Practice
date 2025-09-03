import { faker } from "@faker-js/faker";
import dummymodel from "../model/dummymodel.js";

export const create = async (req,res) => {
    try {
        await dummymodel.deleteMany({});
        const data=[];
        for (let i = 0; i < 10; i++) {
            data.push({
                name: faker.person.fullName(),
                salary: faker.number.int({min:30000, max:1000000}),
                city: faker.location.city(),
                isManager: faker.datatype.boolean(),
            });
        }
        await dummymodel.insertMany(data);
        console.log("User added successfully");
        res.status(200).json({message: "User added successfully"});
    } catch (Error) {
        console.log(`Error found: ${Error}`);
        res.status(500).json({message: Error.message});
    }
}  

export const getData = async (req,res) => {
    try {
        const data= await dummymodel.find();
        res.status(200).json(data);
    } catch (error) {
         console.log(`Error found: ${Error}`);
        res.status(500).json({message: Error.message});
    }
}