import fs from 'fs';

const pool = require('./config/database')
const data = JSON.parse(fs.readFileSync('./counties/counties.json', 'utf8'));

async function insertCounties() {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN'); 

   
    const insertPromises = data.map(county => {
      const [south, north, west, east] = county.boundingbox;
      
      return client.query(
        `UPDATE counties 
         SET geom = ST_MakeEnvelope(west, south, east, north, 4326)
         WHERE geom IS NULL;`,
    
      ).catch(error => {
        
        console.error(`Failed to insert county ${county.osm_id}:`, error.message);
        return null; 
      });
    });

   
    const batchSize = 10; 
    for (let i = 0; i < insertPromises.length; i += batchSize) {
      const batch = insertPromises.slice(i, i + batchSize);
      await Promise.all(batch);
      console.log(`Processed ${Math.min(i + batchSize, insertPromises.length)}/${insertPromises.length} counties`);
    }

    await client.query('COMMIT');
    console.log(`Successfully processed ${data.length} counties`);

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Transaction failed:', error);
    throw error;
  } finally {
    client.release();
  }
}

async function main() {
  try {
    await insertCounties();
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();