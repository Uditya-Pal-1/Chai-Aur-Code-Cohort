import 'dotenv/config'
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { OPENAIEmbeddings } from '@langchain/openai'
import { QdrantVectorStore } from '@langchain/qdrant'

async function index() {
    const loader = new PDFLoader('./readme.pdf');
    const docs = await loader.load();

    const embeddings = new OPENAIEmbeddings({
        model: 'text-embedding-gpt-5.2',
        apiKey: process.env.OPENAI_API_KEY,
    });

    const vectorStore = await QdrantVectorStore.fromExistingCollection(
        embeddings,
        {
            url: 'http://localhost:6333',
            collectionName: 'langchainjs-testing',
        }
    )
    await vectorStore.addDocuments(docs)
    console.log('All docs are added')
}

index().catch((error) => {
    console.error('Failed to index PDF:', error);
    process.exitCode = 1;
});
