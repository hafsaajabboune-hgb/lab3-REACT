import audio from './podcast.mp3';

function LecteurPodcast() {
  return (
    <div>
      <audio controls src={audio}></audio>
    </div>
  );
}

export default LecteurPodcast;