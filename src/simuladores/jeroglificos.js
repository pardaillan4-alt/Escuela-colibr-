/* Signos egipcios sencillos (48×48) para escribir nombres: letra → [cosa que se ve, dibujo] */
const EGI=(()=>{const f=(d,k)=>`<path d="${d}" fill="${k||"#e9c98f"}" stroke="#4a2f14" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/>`,l=(d,w)=>`<path d="${d}" fill="none" stroke="#4a2f14" stroke-width="${w||2.200}" stroke-linejoin="round" stroke-linecap="round"/>`,o=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||1.700}" fill="#4a2f14"/>`,
 cana=x=>f(`M${x-2} 44V30Q${x-9} 12 ${x+3} 4Q${x+11} 14 ${x+3} 30V44Z`,"#8fb56a")+l(`M${x} 44V14`,1.500);
 const E={a:["buitre",f("M14 8Q19 5 22 10L24 17Q37 20 44 36L35 34 33 38H22Q12 34 14 20L9 14Q10 9 14 8Z","#d98a5a")+l("M23 38V44H18M30 38V44H25M22 22Q32 26 38 33")+o(15,11.500)],
 b:["pie",f("M19 4H29V30Q41 32 42 40V43H17Q15 40 18 32Z","#d9a57a")],
 k:["canasta",f("M4 22H38Q36 40 21 40T4 22Z","#8fb56a")+l("M38 24Q47 26 43 37",3)+l("M9 27H33M12 33H30",1.500)],
 d:["mano",f("M3 27Q10 16 23 17H44V22H30V25H45V30H31L29 34Q10 38 3 27Z","#d9a57a")],
 f:["víbora",l("M4 32Q9 20 16 30T29 30Q34 16 44 17",7)+`<path d="M4 32Q9 20 16 30T29 30Q34 16 44 17" fill="none" stroke="#e9c26a" stroke-width="3.400" stroke-linecap="round"/>`+l("M41 13L38 6M45 13L46 6")+o(44,17,1.200)],
 g:["soporte de jarra",f("M12 6H36L31 22 38 42H10L17 22Z","#c9704a")+f("M24 24L30 38H18Z","#f7ecd2")],
 h:["patio",f("M5 8H43V40H28V32H35V16H13V40H5Z","#5f93c9")],
 i:["caña",cana(23)],
 j:["cedazo",`<circle cx="24" cy="24" r="17" fill="#8fb56a" stroke="#4a2f14" stroke-width="2.200"/>`+l("M9 17H39M7 24H41M9 31H39",1.800)],
 l:["león",f("M4 38V32H13Q8 30 8 22Q8 10 17 10T27 20Q42 20 43 32L46 38Z","#e9c26a")+l("M43 30Q48 24 44 18M13 32H28")+o(13,18)+f("M10 10L12 5 17 9Z","#e9c26a")],
 m:["búho",f("M15 18Q9 36 22 42H40Q38 24 31 17Z","#d9a86a")+`<circle cx="22" cy="14" r="10.500" fill="#f3dfb8" stroke="#4a2f14" stroke-width="2.200"/>`+l("M20 42V46M27 42V46M19 26l4 4M25 26l4 4M22 32l4 4")+o(18,13,2)+o(26,13,2)+l("M22 15v4")],
 n:["agua",l("M3 28L8 20 13 28 18 20 23 28 28 20 33 28 38 20 43 28",4.600)+`<path d="M3 28L8 20 13 28 18 20 23 28 28 20 33 28 38 20 43 28" fill="none" stroke="#5fb0e0" stroke-width="2" stroke-linejoin="round"/>`],
 o:["lazo",l("M8 42Q4 22 20 14A8 8 0 1 1 24 28Q40 26 41 42",6)+`<path d="M8 42Q4 22 20 14A8 8 0 1 1 24 28Q40 26 41 42" fill="none" stroke="#e9c26a" stroke-width="2.600" stroke-linecap="round"/>`],
 p:["banquito",f("M10 10H38V38H10Z","#8fb56a")+l("M10 19H38M10 28H38M19 10V38M28 10V38",1.500)],
 q:["cerro",f("M5 40H43V20Q30 4 5 40Z","#c9a26a")+l("M15 40L31 22M25 40L38 24",1.500)],
 r:["boca",f("M3 25Q24 6 45 25Q24 42 3 25Z","#d9604a")+l("M8 25H40",1.500)],
 s:["tela doblada",l("M16 44V14Q16 4 24 4T32 14V34",8)+`<path d="M16 44V14Q16 4 24 4T32 14V34" fill="none" stroke="#f7ecd2" stroke-width="4" stroke-linecap="round"/>`],
 t:["pan",f("M8 36Q8 12 24 12T40 36Z","#d9a257")],
 u:["pollito",f("M10 13A7.500 7.500 0 0 1 24 15Q40 17 41 30L33 32Q30 38 22 37Q12 33 15 21L8 17Z","#e9c26a")+l("M24 37V44H19M30 36V44H25M24 22Q31 23 34 29")+o(16,12)],
 y:["dos cañas",cana(14)+cana(32)],
 z:["cerrojo",f("M4 21H44V27H4Z","#b9a98c")+f("M18 16H22V32H18ZM27 16H31V32H27Z","#8a744a")],
 ch:["cuerda",l("M4 30Q10 12 18 24T32 24T45 20",6)+`<path d="M4 30Q10 12 18 24T32 24T45 20" fill="none" stroke="#e9c26a" stroke-width="2.600" stroke-linecap="round"/>`+l("M13 22L9 34M27 26L23 36",2)]};
 return E})();
const EGI_L={a:"a",b:"b",c:"k",d:"d",e:"i",f:"f",g:"g",h:"",i:"i",j:"j",k:"k",l:"l",m:"m",n:"n",ñ:"n y",o:"o",p:"p",q:"q",r:"r",s:"s",t:"t",u:"u",v:"f",w:"u",x:"k s",y:"y",z:"z",ch:"ch",ll:"y",qu:"q",ce:"s"};
