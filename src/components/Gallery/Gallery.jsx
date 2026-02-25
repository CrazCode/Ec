import styles from './gallery.module.css'

function Gallery() {
  return (
    <div style={{display: 'flex', flexDirection: 'row', padding: '20px 0', gap: '20px', width: '80%', marginLeft: '10%', marginRight: '10%'}}>
      <div className={styles.playstation}>
        <img src='src/assets/images/playstation.png' />
        <div>
          <h1>PlayStation 5</h1>
          <p>Black and White version of the PS5<br/>coming out on sale.</p>
          <p>Shop Now</p>
        </div>
      </div>
      <div style={{width: '50%', display: 'flex', flexDirection: 'column', gap: '20px'}}>
        <div className={styles.womens_collection}>
          <img src='src/assets/images/womens-collection.png' />
          <div>
            <h1>Women's Collection</h1>
            <p>Featured woman collection that<br/>give another vibe.</p>
            <p>Shop Now</p>
          </div>
        </div>
        <div style={{display: 'flex', flexDirection: 'row', gap: '20px'}}>
          <div className={styles.speakers}>
            <img src='src/assets/images/speakers.png' />
            <div>
              <h1>Speakers</h1>
              <p>Amazon wireless speakers</p>
              <p>Shop Now</p>
            </div>
          </div>
          <div className={styles.perfume}>
            <img src='src/assets/images/perfume.png' />
            <div>
              <h1>Perfume</h1>
              <p>GUCCI INTENSE OUD EDP</p>
              <p>Shop Now</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gallery