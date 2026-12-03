import { PDFParse } from "pdf-parse"
import fs from "fs/promises"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { CohereEmbeddings } from '@langchain/cohere'


import dotenv from "dotenv"
import { Pinecone } from "@pinecone-database/pinecone";
dotenv.config()


const parser = new PDFParse({
    data: await fs.readFile("./story.pdf")
})



// -------------------------------- Extract all the text from pdf file -----------------------------
const text = (await parser.getText({ pageJoiner: "" })).text


// -------------------------- split the text into chunks ------------------------------------
const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100
})

const chunks = await textSplitter.splitText(text)


// ------------------- Initialize embeddings [embeddings model] --------------------
const embeddings = new CohereEmbeddings({
    model: 'embed-v5.0-fast',
    apiKey: process.env.COHERE_API_KEY
})



// -------------------- Embedd the text chunks into vectors ---------------------------
const vectors = await embeddings.embedDocuments(chunks)


// ---------------------- initialized pinecone client ----------------------
const pc = new Pinecone({ apiKey: process.env.PINCONE_API_KEY })

const index = pc.Index({
    name: "demoproject",
    host: "https://demoproject-7xt2rpa.svc.aped-4627-b74a.pinecone.io"
})

await index.documents.upsert({
    documents: vectors.map((vector, index) => {
        return {
            _id: `chunk-${index}`,
            embedding: vector,
            content: chunks[index]

        }
    })
})

