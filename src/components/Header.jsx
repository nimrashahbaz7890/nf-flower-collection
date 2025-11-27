
import '../style/Header.css';
import abc from './../assets/images/N.jpg'
function Header() {
  return (
    <div class="Header">
        <img src={abc} alt="" />
        <h1>Nature's <br />Flourish</h1>
        <div class="sec"> Home</div>
        <div class="sec"> Bouquets</div>
        <div class="sec"> Basket Bouquets</div>
        <div class="sec"> Box Bouquets</div>
        <div class="sec"> Occassions</div>
        


    </div>
  )
}

export default Header