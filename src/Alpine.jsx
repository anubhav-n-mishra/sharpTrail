import React from 'react'

// A fixed seed keeps the tree line still while the learner's progress changes.
function forest(start,end,y,slope,size,fill,seed){
 let n=seed
 const random=()=>((n=16807*n%2147483647)/2147483647)
 let trees=[]
 for(let x=start;x<end;x+=3+random()*size*.14){
   const h=size*(.25+random()*.82)
   trees.push(<use key={x} href="#fir" fill={fill} transform={`translate(${x} ${y+slope*(x-start)+random()*10}) scale(${h/100})`}/>)
 }
 return trees
}
export default function Alpine(){
 return <svg className="alpine" viewBox="0 0 860 320" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
 <defs>
  <linearGradient id="air" x2=".3" y2="1"><stop stopColor="#aaa0ff"/><stop offset=".53" stopColor="#f2d5ff"/><stop offset=".77" stopColor="#ffe2bb"/></linearGradient>
  <linearGradient id="mist"><stop stopColor="#eeeaff"/><stop offset=".16" stopColor="#eeeaff" stopOpacity=".93"/><stop offset=".49" stopColor="#eeeaff" stopOpacity="0"/></linearGradient>
  <linearGradient id="ridge" x2=".4" y2="1"><stop stopColor="#6856c3"/><stop offset="1" stopColor="#beb0fa"/></linearGradient>
  <linearGradient id="land" x2=".2" y2="1"><stop stopColor="#8876ea"/><stop offset="1" stopColor="#4433a2"/></linearGradient>
  <path id="fir" d="M0 0h-2v-14l-23 4 12-15-8 2 12-19-9 4 11-21-6 2 9-21-3 2L0-100l8 25-4-2 10 22-6-3 10 22-8-4 12 19-9-4 13 16-24-5V0Z"/>
  <path id="bird" d="M-10-4Q-2-4 0 0Q4-7 11-7Q3-4 0 4Q-4-2-10-4"/>
 </defs>
 <rect width="860" height="320" fill="url(#air)"/>
 <circle cx="565" cy="118" r="84" fill="#ffeccc" opacity=".22"/>
 <g className="nightSky" fill="#f6f4ff">
 {Array.from({length:43},(_,i)=><circle key={i} cx={290+(i*157%560)} cy={8+(i*53%116)} r={i%5===0?1.9:1.1}/>)}
 </g>
 <circle className="sun" cx="565" cy="118" r="57" fill="#ffefc2"/>
 <g fill="#fff4ee" opacity=".73">
 <path d="M91 82h277q-18-6-44-5-12-18-42-13-23-31-52-21-27 4-35 25-42-5-48 8zM608 89h219l-40-7q-7-13-35-11-20-24-41-18-26 2-34 22-19-6-35 8zM370 109h158l-54-6-17-6q-20-4-37 6z"/>
 </g>
 <path fill="#c4b2fc" d="M0 210 250 106 315 121 370 95 455 158 503 128 521 135 556 120 585 148 643 109 742 141 860 60V320H0"/>
 <path fill="url(#ridge)" d="M0 274 247 161 287 166 350 132 375 135 447 60 469 87 487 97 538 157 578 174 652 125 706 74 775 143 860 102V320H0"/>
 <path fill="#fff3f3" d="m375 135 72-75 22 27 18 10 42 50-50-34 7 16-33-24-7-23-20 31-16-2zM652 125l54-51 54 54-39-22 5 16-22-27-19 22 2-11z"/>
 <path fill="#8975db" d="m447 60-14 42-42 64-14 10 30-50-32 9zM706 74l-12 57-52 48-24-23z"/>
 <path d="M0 201 289 112l79 66 36-13 35 16 83 22 123-52 44 6 96-64 75 44V320H0" fill="#9383ec"/>
 <path d="M0 202q178-73 370-7l142 22 172-43 176 16v130H0" fill="#7667cd"/>
 {forest(190,488,151,.26,32,'#7667cd',5)}
 <path d="M300 213h390l-84 67H384z" fill="#c1bcff"/>
 <path d="M430 218h140l-100 5 65 3-143 7z" fill="#ffe0d2"/>
 <path d="M860 135Q717 131 627 185T447 245L0 164v156h860" fill="url(#land)"/>
 {forest(574,862,218,-.34,54,'#5846b5',14)}
 <path d="M640 188c-149 35 47 16-68 47s-34 38-1 85h-139c72-67 6-65 117-87s-53-17 91-45" fill="#ffd090"/>
 <path d="M860 158Q771 152 720 206T555 262L466 320h394" fill="#3e318e"/>
 {forest(631,860,249,-.38,83,'#3e318e',8)}
 <path d="M0 191Q305 172 467 294l74 26H0" fill="#4c3da3"/>
 {forest(219,435,212,.38,86,'#4c3da3',81)}
 <path d="M860 212Q780 215 725 258T547 320H860" fill="#24195d"/>
 {forest(745,864,267,-.35,152,'#24195d',1)}
 {forest(629,745,306,-.33,57,'#24195d',11)}
 <g fill="#362775"><use href="#bird" x="520" y="69"/><use href="#bird" x="553" y="50"/><use href="#bird" x="408" y="41"/></g>
 <g transform="translate(629 195)">
 <path stroke="#302161" strokeWidth="3" d="M0 0v-68"/>
 <path fill="#ff703f" d="M1-68c19-9 24 6 47-3l-7 12 7 8c-24 10-31-7-47 2z"/>
 <circle cy="-69" r="3" fill="#352368"/>
 </g>
 <g transform="translate(507 286) scale(1.12)" fill="#221956">
 <path d="m-8-27-8 25 9 2 7-20 9 10 1 11 9-1-3-15L7-32Z"/>
 <path d="M-10-54Q0-65 8-54L12-32 6-25-10-28Z" fill="#ff8548"/>
 <circle cy="-64" r="7"/><path d="m-8-65 3-6 10 1 7 5z"/>
 <rect x="-16" y="-56" width="15" height="26" rx="5"/>
 <path d="M5-50 14-38l9-3" stroke="#ff8548" fill="none" strokeWidth="6" strokeLinecap="round"/>
 <path d="m24-45-1 46" stroke="#211959" strokeWidth="2"/>
 </g>
 <path fill="#291e6c" d="M290 320q120-61 239-33l45 33z"/>
 <g fill="#fec982">{Array.from({length:32},(_,i)=><ellipse key={i} cx={i%2?650+i*6:447-i*3} cy={306+9*Math.sin(i*5)-(i%2?i:0)} rx="2" ry="3"/>)}</g>
 <rect width="860" height="320" fill="url(#mist)"/>
 </svg>
}
