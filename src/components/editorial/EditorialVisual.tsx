import type { CSSProperties } from 'react';
import { editorialPhotos, projectVisuals, type EditorialPhoto } from '../../data/editorialVisuals';

export function EditorialPhotoPanel({photo=editorialPhotos.meeting,className='',imageClassName='',priority=false}:{photo?:EditorialPhoto;className?:string;imageClassName?:string;priority?:boolean}){
  return <figure className={`min-w-0 ${className}`}>
    <img src={photo.src} alt={photo.alt} className={`block w-full object-cover ${imageClassName}`} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async"/>
  </figure>;
}

export function ProjectVisual({slug,detail=false,showCaption=true,compact=false}:{slug:string;detail?:boolean;showCaption?:boolean;compact?:boolean}){
  const v=projectVisuals[slug];
  if(!v)return null;
  if(v.kind==='photo')return <figure className="min-w-0">
    <img className={`block w-full object-cover ${compact?'h-56':detail?'aspect-[16/9]':'aspect-[16/10]'}`} src={v.photo.src} alt={v.photo.alt} loading="lazy" decoding="async"/>
    {showCaption&&<figcaption className="mt-2 text-[11px] text-stone-500">Illustrative image, not a client system.</figcaption>}
  </figure>;
  const screens=detail?v.screens:v.screens.slice(0,2);
  return <figure className="min-w-0">
    <div className={`doxa-device-field ${detail?'doxa-device-detail':''} ${compact?'doxa-device-compact':''} ${slug==='beacon'?'doxa-device-beacon':slug==='faithklinik'?'doxa-device-faith':''}`} style={{'--screen-count':screens.length} as CSSProperties}>
      {screens.map((screen,i)=><div key={screen.src} className={`doxa-device ${i===1&&!detail?'doxa-device-offset':''}`}><img src={screen.src} alt={screen.alt} className="block w-full h-auto rounded-[0.8rem]" loading="lazy" decoding="async" width="443" height="960"/></div>)}
    </div>
    {showCaption&&<figcaption className="flex flex-wrap gap-2 justify-between mt-2 text-[11px] text-stone-500"><span>Published product screens · {v.name}</span><a href={v.store} target="_blank" rel="noreferrer" className="underline underline-offset-2">View on the App Store</a></figcaption>}
  </figure>;
}
