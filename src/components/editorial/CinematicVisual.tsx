import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { EditorialFilm } from '../../data/editorialFilms';

type MotionPreference = Navigator & { connection?: { saveData?: boolean } };

export function FilmCredit({film, className=''}:{film:EditorialFilm;className?:string}){
  return <figcaption className={`text-[11px] leading-relaxed ${className}`}>
    Illustrative editorial footage · Mixkit. {film.credit.map((source, index)=>
      <span key={source.url}>{index > 0 ? ' · ' : ''}<a href={source.url} target="_blank" rel="noreferrer" className="underline decoration-current/40 underline-offset-2">{source.label}</a></span>
    )}
  </figcaption>;
}

// Poster-first, muted, and viewport-aware: no video download for reduced-motion,
// data-saving visitors, background tabs or offscreen panels; play remains opt-in.
export default function CinematicVisual({film,className='',priority=false}:{film:EditorialFilm;className?:string;priority?:boolean}){
  const surface=useRef<HTMLDivElement>(null);
  const player=useRef<HTMLVideoElement>(null);
  const [loaded,setLoaded]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [unavailable,setUnavailable]=useState(false);
  const [manual,setManual]=useState<'play'|'pause'|null>(null);
  const [visible,setVisible]=useState(false);
  const [foreground,setForeground]=useState(!document.hidden);
  const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean((navigator as MotionPreference).connection?.saveData));

  useEffect(()=>{
    const query=window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setReduced(query.matches || Boolean((navigator as MotionPreference).connection?.saveData));
    const handleVisibility=()=>setForeground(!document.hidden);
    query.addEventListener('change',sync);
    document.addEventListener('visibilitychange',handleVisibility);
    const node=surface.current;
    const observer=new IntersectionObserver(entries=>setVisible(entries[0]?.isIntersecting && entries[0].intersectionRatio>=0.35),{threshold:[0,.35]});
    if(node)observer.observe(node);
    return ()=>{query.removeEventListener('change', sync);document.removeEventListener('visibilitychange',handleVisibility);observer.disconnect();};
  },[]);

  const shouldPlay=(manual==='play'||(manual!=='pause'&&!reduced))&&visible&&foreground&&!unavailable;
  useEffect(()=>{if(shouldPlay)setLoaded(true);},[shouldPlay]);
  useEffect(()=>{
    const video=player.current;
    if(!video)return;
    if(shouldPlay&&loaded){video.play().catch(()=>setPlaying(false));}
    else video.pause();
  },[shouldPlay,loaded]);

  function toggle(){
    if(playing){setManual('pause');player.current?.pause();return;}
    setManual('play');setLoaded(true);
    // If a browser blocks autoplay, a direct gesture can restart a loaded video.
    if(player.current){player.current.play().catch(()=>setPlaying(false));}
  }

  return <div ref={surface} className={`doxa-cinematic relative isolate overflow-hidden bg-[#E8E3DA] ${className}`}>
    <img src={film.poster} alt={film.alt} className="absolute inset-0 block w-full h-full object-cover" loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async"/>
    {loaded&&!unavailable&&<video ref={player} src={film.src} poster={film.poster} muted loop playsInline preload="metadata" aria-hidden="true" disablePictureInPicture disableRemotePlayback className="absolute inset-0 block w-full h-full object-cover" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setPlaying(false);setUnavailable(true);}}/>}
    {!unavailable&&<button type="button" onClick={toggle} className="doxa-motion-control" aria-label={playing?`Pause ${film.label}`:`Play ${film.label}`} title={playing?'Pause motion':'Play motion'}>{playing?<Pause size={16} strokeWidth={1.7}/>:<Play size={16} strokeWidth={1.7}/>}<span>{playing?'Pause':'Play'}</span></button>}
  </div>;
}
