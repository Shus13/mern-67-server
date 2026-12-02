import mongoose from "mongoose"
import { dbConfig } from "./AppConfig"

(async () => {
    try {
        await mongoose.connect(dbConfig.mongoUrl as string, {
            dbName: dbConfig.dbName,
            autoCreate: true,
            autoIndex: true,
        })
        console.log("******** MONGODB Connected Successfully ********")
    } catch (exception) {
        console.log("********* ERROR DB CONNECTION *********")
        console.error(exception)
        console.log("********* MONGODB ERROR ENDS **********")
        process.exit(1)
    }
})();