import {diaAbsoluto,fechaLocal,aHebreo,textoHebreo,lecturaDe} from './hebreo.ts'

export const nombres='Bereshit|Nóaj|Lej Lejá|Vayerá|Jayé Sará|Toledot|Vayetzé|Vayishlaj|Vayéshev|Miketz|Vayigash|Vayejí|Shemot|Vaerá|Bo|Beshalaj|Yitró|Mishpatim|Terumá|Tetzavé|Ki Tisá|Vayakhel|Pekudé|Vayikrá|Tzav|Sheminí|Tazría|Metzorá|Ajaré Mot|Kedoshim|Emor|Behar|Bejukotái|Bamidbar|Nasó|Behaalotjá|Shelaj|Kóraj|Jukat|Balak|Pinjás|Matot|Masé|Devarim|Vaetjanán|Ékev|Reé|Shoftim|Ki Tetzé|Ki Tavó|Nitzavim|Vayélej|Haazinu|Vezot Haberajá'.split('|')
export const nombresHe='בְּרֵאשִׁית|נֹחַ|לֶךְ־לְךָ|וַיֵּרָא|חַיֵּי שָׂרָה|תּוֹלְדוֹת|וַיֵּצֵא|וַיִּשְׁלַח|וַיֵּשֶׁב|מִקֵּץ|וַיִּגַּשׁ|וַיְחִי|שְׁמוֹת|וָאֵרָא|בֹּא|בְּשַׁלַּח|יִתְרוֹ|מִשְׁפָּטִים|תְּרוּמָה|תְּצַוֶּה|כִּי תִשָּׂא|וַיַּקְהֵל|פְקוּדֵי|וַיִּקְרָא|צַו|שְׁמִינִי|תַזְרִיעַ|מְצֹרָע|אַחֲרֵי מוֹת|קְדֹשִׁים|אֱמוֹר|בְּהַר|בְּחֻקֹּתַי|בְּמִדְבַּר|נָשֹׂא|בְּהַעֲלֹתְךָ|שְׁלַח־לְךָ|קֹרַח|חֻקַּת|בָּלָק|פִּינְחָס|מַטּוֹת|מַסְעֵי|דְּבָרִים|וָאֶתְחַנַּן|עֵקֶב|רְאֵה|שׁוֹפְטִים|כִּי־תֵצֵא|כִּי־תָבוֹא|נִצָּבִים|וַיֵּלֶךְ|הַאֲזִינוּ|וְזֹאת הַבְּרָכָה'.split('|')
const fiestaHe:Record<string,string>={'Rosh Hashaná':'רֹאשׁ הַשָּׁנָה','Yom Kipur':'יוֹם כִּפּוּר','Sucot':'סֻכּוֹת','Sheminí Atzéret':'שְׁמִינִי עֲצֶרֶת','Simjat Torá':'שִׂמְחַת תּוֹרָה','Pésaj':'פֶּסַח','Shavuot':'שָׁבוּעוֹת'}
const fichas:Record<number,string>={0:'bereshit',1:'noaj',2:'lej-leja',10:'vayigash',16:'yitro',20:'ki-tisa',29:'kedoshim',34:'naso',47:'shoftim',50:'nitzavim'}
const libros=['Génesis','Éxodo','Levítico','Números','Deuteronomio']
const rangos=[
 '1:1–6:8 6:9–11:32 12:1–17:27 18:1–22:24 23:1–25:18 25:19–28:9 28:10–32:3 32:4–36:43 37:1–40:23 41:1–44:17 44:18–47:27 47:28–50:26',
 '1:1–6:1 6:2–9:35 10:1–13:16 13:17–17:16 18:1–20:23 21:1–24:18 25:1–27:19 27:20–30:10 30:11–34:35 35:1–38:20 38:21–40:38',
 '1:1–5:26 6:1–8:36 9:1–11:47 12:1–13:59 14:1–15:33 16:1–18:30 19:1–20:27 21:1–24:23 25:1–26:2 26:3–27:34',
 '1:1–4:20 4:21–7:89 8:1–12:16 13:1–15:41 16:1–18:32 19:1–22:1 22:2–25:9 25:10–30:1 30:2–32:42 33:1–36:13',
 '1:1–3:22 3:23–7:11 7:12–11:25 11:26–16:17 16:18–21:9 21:10–25:19 26:1–29:8 29:9–30:20 31:1–31:30 32:1–32:52 33:1–34:12'
].flatMap((lista,b)=>lista.split(' ').map(r=>({libro:libros[b],r})))
/** Las 54 parashot del ciclo, en orden. `i` es el índice que usa `semana().ids`. */
export const CICLO=nombres.map((nombre,i)=>({i,nombre,he:nombresHe[i],libro:rangos[i].libro,rango:rangos[i].r,ficha:fichas[i] as string|undefined}))
/**
 * Para cada parashá, a cuántas semanas está su Shabat más cercano; con preferencia por una semana en que se lee sola.
 * Vezot Haberajá no aparece: se lee en Simjat Torá, nunca en un Shabat ordinario.
 */
export function semanasDelCiclo(now:Date,israel=false):Record<number,number>{
 const solas:Record<number,number>={},dobles:Record<number,number>={},base=diaAbsoluto(now)
 const buscadas=nombres.length-1
 for(let k=0;k<=520*2&&Object.keys(solas).length<buscadas;k++){
  const n=k%2?-(k+1)/2:k/2
  const {ids}=lecturaDe(base+7*n,israel)
  for(const i of ids)(ids.length===1?solas:dobles)[i]??=n
 }
 return {...dobles,...solas}
}
const fecha=new Intl.DateTimeFormat('es-MX',{day:'numeric',month:'long',year:'numeric'})
/** Semana de domingo a sábado, según la fecha local del dispositivo. */
export function semana(now:Date,offset=0,israel=false){
 const {sabado:abs,ids,fiesta}=lecturaDe(diaAbsoluto(now)+7*offset,israel)
 const sabado=fechaLocal(abs)
 const partes=ids.map(i=>rangos[i])
 const nombre=fiesta?'Shabat de '+fiesta:ids.map(i=>nombres[i]).join(' – ')
 const texto=partes.length?partes[0].libro+' '+partes[0].r.split('–')[0]+'–'+partes.at(-1)!.r.split('–')[1]:'Lectura especial de la festividad'
 const url='https://www.hebcal.com/hebcal?v=1&year='+sabado.getFullYear()+'&month='+(sabado.getMonth()+1)+'&s=on&d=on&maj=on&i='+(israel?'on':'off')
 return {nombre,he:fiesta?fiestaHe[fiesta]:ids.map(i=>nombresHe[i]).join(' – '),fecha:fecha.format(sabado),hebrea:textoHebreo(aHebreo(abs)),texto,ids,ficha:ids.length===1?fichas[ids[0]]:undefined,chag:!!fiesta,url,sabado}
}
