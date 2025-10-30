import { SampleAgent } from './agents/sample_agent';
import { connectToGoogleApi } from './connectors/google_api';
import config from './config/default.json';

const agent = new SampleAgent();

async function initialize() {
    try {
        await connectToGoogleApi(config.apiKey);
        agent.start();
        console.log('Agent initialized and running.');
    } catch (error) {
        console.error('Error initializing agent:', error);
    }
}

initialize();