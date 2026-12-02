import { createServer } from "http";
import app from "./app";

const httpServer = createServer(app);

const HOST: string = "127.0.0.1"
const PORT: number = 9005


httpServer.listen(PORT, HOST, () => {
    console.log(`Server is running on port ${PORT} and URL: http://${HOST}:${PORT}`)
    console.log("CLick Ctrl + C to disconnect")
})


httpServer.on("error", (err:Error)=> {
    console.error("Error running on server")
    console.error(err)
    process.exit(1)
})