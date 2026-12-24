import {Folios} from './Folios'
import {getActiveChapter,FOLIO_CHAPTERS} from '../utils/folios'
export default function DocumentFolioViewer({docKey,title,initialPage,requestedPage,onActivePageChange,compact}:{
 docKey:string;title:string;pdfUrl?:string;initialPage?:number;compact?:boolean;requestedPage?:{page:number;nonce:number}|null;onOpenSplit?:()=>void
 onActivePageChange?:(info:{page:number;visiblePages:number[];chapter?:string})=>void
}){
 return <Folios key={docKey} slug={docKey} titulo={title} paginaInicial={initialPage} salto={requestedPage} compacto={compact}
 onPagina={page=>onActivePageChange?.({page,visiblePages:[page],chapter:getActiveChapter(FOLIO_CHAPTERS[docKey]||[],[page])?.title})}/>
}
