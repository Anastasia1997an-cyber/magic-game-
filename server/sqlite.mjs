import {DatabaseSync} from 'node:sqlite';
import {mkdirSync,readFileSync} from 'node:fs';
import {dirname} from 'node:path';
export function createSQLiteVisitStore(path){
 mkdirSync(dirname(path),{recursive:true});const db=new DatabaseSync(path);
 db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
 db.exec(readFileSync(new URL('../migrations/0001_visits.sql',import.meta.url),'utf8'));
 const create=db.prepare('INSERT OR IGNORE INTO visit_rooms (code,version,state,expires_at) VALUES (?,1,?,?)');
 const load=db.prepare('SELECT version,state,expires_at FROM visit_rooms WHERE code = ?');
 const update=db.prepare('UPDATE visit_rooms SET state = ?, expires_at = ?, version = version + 1 WHERE code = ? AND version = ?');
 const cleanup=db.prepare('DELETE FROM visit_rooms WHERE code IN (SELECT code FROM visit_rooms WHERE expires_at <= ? ORDER BY expires_at LIMIT ?)');
 return {
  async create(code,state,expires){return create.run(code,JSON.stringify(state),expires).changes===1;},
  async load(code){const r=load.get(code);return r?{version:r.version,state:JSON.parse(r.state),expires:r.expires_at}:null;},
  async cas(code,version,state,expires){return update.run(JSON.stringify(state),expires,code,version).changes===1;},
  async cleanup(now,n=32){return cleanup.run(now,n).changes;},
  close(){db.close();}
 };
}
