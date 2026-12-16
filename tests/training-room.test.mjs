import test from 'node:test'
import assert from 'node:assert/strict'
const host=process.env.FIRESTORE_EMULATOR_HOST
if(!/^127\.0\.0\.1:\d+$/.test(host))throw Error('Use the local Firestore emulator.')
const project='demo-personal-site-rules'
const base='http://'+host+'/v1/projects/'+project+'/databases/(default)/documents/'
function auth(uid,provider='anonymous',email='',verified=true){
 const payload={sub:uid,user_id:uid,email,email_verified:verified,firebase:{sign_in_provider:provider},aud:project,iss:'https://securetoken.google.com/'+project,iat:Date.now()/1000|0,exp:(Date.now()/1000|0)+3600}
 const encode=o=>Buffer.from(JSON.stringify(o)).toString('base64url')
 return encode({alg:'none',typ:'JWT'})+'.'+encode(payload)+'.'
}
async function check(path,user,status,fields){
 const response=await fetch(base+path,{method:fields?'PATCH':'GET',headers:user?{Authorization:'Bearer '+user}:{},body:fields?JSON.stringify({fields}):undefined})
 const body=await response.text()
 assert.equal(response.status,status,path+' '+body.slice(0,100))
}
test('Only the verified Google instructor controls progress and reads the roster',async()=>{
 const owner='seungyeon980808@gmail.com'
 const teacher=auth('t','google.com',owner)
 const student=auth('s')
 const path='trainingRooms/4653',people=path+'/runs/test/participants'
 const data={open:{booleanValue:true},started:{timestampValue:new Date().toISOString()},n:{integerValue:'0'},free:{booleanValue:false},rev:{integerValue:'1'},run:{stringValue:'test'}}
 const course='trainingCourses/design'
 const assignment={instructor:{stringValue:owner},code:{stringValue:'4653'}}
 await check(course,'owner',200,assignment)
 await check(course,teacher,200)
 await check(course,teacher,403,assignment)
 await check(path,teacher,200,data)
 for(const other of [null,student,auth('g','google.com','other@example.org'),auth('n','google.com',owner,false),auth('p','password',owner)]){
  await check(course,other,403)
  await check(path,other,403,data)
  await check(people,other,403)
  await check(people+'/someone_else',other,403)
 }
 await check(path,student,200)
 await check(people+'/s',auth('s'),404)
 await check(people,teacher,200)
 await check(path,teacher,200,{...data,open:{booleanValue:false}})
 await check(path,student,403)
})
