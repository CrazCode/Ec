import styles from './mainButton.module.css'


function MainButton({MainButton_placing, word_products}) {
  
  return (
    <div style={MainButton_placing === 'top_placing' ? 
        {position: 'absolute', right: '10%', top: '10%', transform: 'scale(.7 , .8)', fontSize: '1.4rem'  } 
        : 
        {marginLeft: '10%', width: '80%', marginRight: '10%', marginBottom: '80px'}}>
      <div className={styles.main_button}>View All {word_products && 'Products'}</div>
    </div>
  )
}

export default MainButton