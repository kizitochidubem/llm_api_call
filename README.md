# Calling an LLM API

A small Node.js example project that sends a prompt to an LLM API endpoint and prints the response to your console.

## Features
- Sends a chat completion request to an LLM API endpoint
- Prints the model answer to the console

## Prerequisites

- An API key for the target LLM provider
- `dotenv` dependency installed

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with the following values:

```env
OPENROUTER_API_KEY=Your open router api key here 
BASE_API_URL=https://api.openrouter.ai
MODEL_NAME=inclusionai/ring-2.6-1t:free or any other model name
```

> Replace the values with the API URL, model name, and API key you want to use.

## Usage

Run the script with a prompt argument:

```bash
node main.js "What is the capital of Nigeria"
```

The script will send the prompt to the configured API and print a response for you.
