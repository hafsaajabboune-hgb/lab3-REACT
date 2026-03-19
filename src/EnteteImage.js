import image from './banniere-site.jpg';

function EnteteImage() {
  return (
    <div>
      <img src={image} alt="Bannière" style={{ width: '100%' }} />
    </div>
  );
}

export default EnteteImage;