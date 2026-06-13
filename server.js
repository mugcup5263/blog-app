require('dotenv').config();
const express = require('express');
const { Client } = require('@notionhq/client');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());

// =================================================================
// IMPORTANT: REPLACE WITH YOUR NOTION API KEY AND DATABASE ID
// =================================================================
const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID;
// =================================================================

app.get('/posts', async (req, res) => {
  try {
    const response = await notion.databases.query({
      database_id: databaseId,
    });
    res.json(response.results);
  } catch (error) {
    console.error('Error fetching from Notion API:', error);
    res.status(500).json({ error: 'Failed to fetch data from Notion' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});