import React from 'react'

export function Block({size=100}) {
  return <g transform={'scale('+size/100+')'}>
    <rect width="100" height="100" fill="#ffac40" stroke="#994619" strokeWidth="3" rx="7"/>
    <rect x="10" y="10" width="80" height="80" rx="4" fill="#ffd079" stroke="#bf6227" strokeWidth="3"/>
    <path d="M10 36H90M10 64H90" stroke="#cb7632" strokeWidth="3"/>
    <path d="M14 14L86 86M86 14L14 86" stroke="#b55619" strokeWidth="14"/>
    <path d="M14 14L86 86M86 14L14 86" stroke="#ffb147" strokeWidth="9"/>
    {[15,85].map(x=>[15,85].map(y=><circle key={x+'-'+y} cx={x} cy={y} r="2.7" fill="#8e411d"/>))}
  </g>
}

export function FloatArt(){
  return <g transform="translate(0 13)">
    <ellipse cx="170" cy="193" rx="128" ry="10" fill="#a2d4df" opacity=".55"/>
    <path d="M48 46V178Q48 193 64 193H276Q292 193 292 178V46" fill="#f5ffff" stroke="#276795" strokeWidth="4"/>
    <path d="M51 100H289V176Q289 190 275 190H65Q51 190 51 176Z" fill="#99e6f8"/>
    <g transform="translate(123 51)"><g className="bobbing"><Block size={94}/></g></g>
    <path d="M51 100q20 -10 40 0t40 0t40 0t40 0t40 0t38 0V178Q289 190 275 190H65Q51 190 51 178Z" fill="#249fe7" opacity=".36"/>
    <path d="M51 100q20 -10 40 0t40 0t40 0t40 0t40 0t38 0" stroke="#1786c3" strokeWidth="3" fill="none"/>
    <path d="M62 58V169Q62 178 70 178" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    {[[90,130,6],[104,157,4],[252,148,8],[240,127,4],[224,170,3]].map(([x,y,r])=><circle key={x} cx={x} cy={y} r={r} fill="#d2f9ff" stroke="#55b1e1" strokeWidth="1.5"/>)}
  </g>
}

export function Car({turn=0}){
  return <g stroke="#343055" strokeWidth="2.5" strokeLinejoin="round">
    <path d="M-45 -14V-29Q-44 -34 -32 -35L-20 -51Q-17 -55 -9 -55H10Q16 -55 21 -49L33 -34L45 -30Q51 -28 51 -15V-10H-45Z" fill="#ff6349"/>
    <path d="M-24 -34L-13 -49H-4V-34ZM2 -49H11Q15 -49 25 -34H2Z" fill="#beefff" strokeWidth="2"/>
    <path d="M-41 -28H-34M41 -24H49" stroke="#ffe97a" strokeWidth="5"/>
    <path d="M-42 -13H50" stroke="#b83c33" strokeWidth="4"/>
    <path d="M4 -28H10" strokeLinecap="round"/>
    {[-26,31].map(x=><g key={x} transform={'translate('+x+' -11) rotate('+turn+')'}><circle r="11" fill="#383b58"/><circle r="6.5" fill="#edf1ff"/><path d="M0 -5V5M-5 0H5" strokeWidth="2" stroke="#949cbe"/></g>)}
  </g>
}
export function Road({progress,thumb=false,distance=0}){
  return <g>
    <rect width="540" height="226" rx="20" fill="#d9f3ff"/>
    <circle cx="113" cy="60" r="29" fill="#ffcd42"/>
    <g fill="#fff"><path d="M167 78a14 14 0 0 1 12 -21a21 21 0 0 1 41 1a13 13 0 0 1 9 20Z"/><path d="M355 51a11 11 0 0 1 11 -16a18 18 0 0 1 34 -2a12 12 0 0 1 11 18Z"/></g>
    <path d="M0 130L93 81L172 117L288 44L426 128L480 87L540 121V186H0Z" fill="#97afdc"/>
    <path d="M247 70L288 44L334 72L306 68L293 78L276 65Z" fill="#fff"/>
    <path d="M0 114Q92 80 230 135Q380 63 540 122V188H0Z" fill="#79c795"/>
    <path d="M0 151Q90 117 259 144Q450 105 540 148V190H0Z" fill="#b4df79"/>
    {[32,181,367,397,514].map((x,i)=><g key={x} transform={'translate('+x+' 163) scale('+(i%2?.77:1)+')'}><rect x="-4" y="-25" width="8" height="26" fill="#985733"/><path d="M0 -68L-17 -35H-10L-22 -16H22L10 -35H17Z" fill="#228d72"/></g>)}
    <rect y="166" width="540" height="46" fill="#525773"/><path d="M0 197H540" stroke="white" strokeWidth="4" strokeDasharray="21 15"/>
    <path d="M0 213H540" stroke="#303550" strokeWidth="5"/>
    <path d="M58 164V109M482 164V90" stroke="#23284a" strokeWidth="4"/>
    <path d="M58 108H93L83 119L93 130H58Z" fill="#7040e5"/>
    <g transform="translate(482 90)"><rect width="40" height="24" fill="#fff" stroke="#23284a"/>{Array.from({length:15},(_,i)=>i%2?null:<rect key={i} x={i%5*8} y={Math.floor(i/5)*8} width="8" height="8" fill="#23284a"/>)}</g>
    <g transform={'translate('+(58+424*progress)+' 184)'}><g className={thumb?'cruise':''}><g transform={thumb?'scale(1.8)':'scale(1)'}><Car turn={progress*2200}/></g></g></g>
    {!thumb&&<g><path d="M58 241H482" stroke="#d7d7ef" strokeWidth="7" strokeLinecap="round"/><path d={'M58 241H'+(58+424*progress)} stroke="#7243dd" strokeWidth="7" strokeLinecap="round"/>
      <circle cx={58+424*progress} cy="241" r="8" stroke="#7243dd" strokeWidth="4" fill="white"/>
      {[0,.5,1].map(t=><text key={t} x={58+424*t} y="268" fontSize="19" fill="#28274a">{distance*t}</text>)}</g>}
  </g>
}
export function RideArt(){return <g transform="translate(16 69) scale(.57)"><Road progress={.45} thumb/></g>}
