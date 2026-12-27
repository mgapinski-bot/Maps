export const OFFICIAL_PDF='https://www.les3vallees.com/media/download/plan-3-vallees-pdf.pdf';
export async function fetchOfficial(fetcher=fetch, signal){
 const response=await fetcher(OFFICIAL_PDF,{mode:'cors',credentials:'omit',signal});
 if(!response.ok)throw Error('HTTP '+response.status);
 const blob=await response.blob();
 if(blob.size>60000000)throw Error('PDF przekracza limit 60 MB');
 const header=await blob.slice(0,5).text();
 if(header!=='%PDF-')throw Error('Serwer nie zwrócił PDF');
 return new Blob([blob],{type:'application/pdf'});
}
export async function initialMap({read,download,disabled=false}){
 let cached;
 try{cached=await read()}catch{}
 if(cached?.blob)return {kind:'saved',record:cached};
 if(disabled)return {kind:'disabled'};
 try{return {kind:'downloaded',blob:await download()}}catch(error){return {kind:'fallback',error}}
}
