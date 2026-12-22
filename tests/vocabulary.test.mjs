import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const base=new URL('../',import.meta.url);
const v=JSON.parse(fs.readFileSync(new URL('VOCABULARY-AUDIO-MANIFEST.json',base),'utf8'));
const game=fs.readFileSync(new URL('public/game.html',base),'utf8'),school=fs.readFileSync(new URL('public/school.html',base),'utf8');
const x=game.indexOf('const BUILTIN=')+14;
const g=JSON.parse(game.slice(x,game.indexOf(';BUILTIN.words',x)));
const a=JSON.parse(school.match(/<script id="school-assets" type="application\/json">(.*?)<\/script>/s)[1]);
const checksum=uri=>createHash('sha256').update(Buffer.from(uri.split(',')[1],'base64')).digest('hex');
test('Verifiable audio checksums and literal Dog labels in both castle and school',()=>{
 for(const [mapping,audio] of [[v.castle,g.audio],[v.school,a.audio]])for(const [k,item] of Object.entries(mapping)){assert.ok(audio[k],k);assert.equal(checksum(audio[k]),item.sha256,k);assert.ok(item.seconds>.12,k)}
 assert.equal(g.words.dog[1],'Dog');assert.equal(v.castle['en-dog'].word,'Dog');assert.equal(v.school['en-dog'].word,'Dog');assert.equal(v.castle['en-dog'].sha256,v.school['en-dog'].sha256);
});
test('Castle has every vocabulary word in both languages and both playback orders',()=>{
 for(const k of Object.keys(g.words))for(const prefix of ['ru-','en-','both-ru-en-','both-en-ru-'])assert.ok(g.audio[prefix+k],prefix+k)
 assert.ok(game.includes('prefs.customWordVoice'));assert.ok(game.includes('BUILTIN.audio["both-"+r.join("-")+"-"+e]'));
});
