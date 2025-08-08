import styled from 'styled-components';

type CardProp = {
  id: string,
  name: string,
  price: number,
  state: string
}

const Card = ({ cert }: CardProp) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="top-section">
        </div>
        <div className="bottom-section">
          <span className="title">{cert.name}</span>
          <div className="row row1">
            <div className="item">
              <span className="big-text">{cert.price}</span>
              <span className="regular-text">price</span>
            </div>
            <div className="item">
              {/* <span className="big-text">38,631</span> */}
              <span className="regular-text">{cert.state}</span>
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    width: 230px;
    border-radius: 20px;
    background: #1b233d;
    padding: 5px;
    overflow: hidden;
    box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 20px 0px;
    transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    cursor: pointer;
  }

  .card:hover {
    transform: scale(1.05);
  }

  .card .top-section {
    height: 150px;
    border-radius: 15px;
    display: flex;
    flex-direction: column;
    background: linear-gradient(45deg, rgb(4, 159, 187) 0%, rgb(80, 246, 255) 100%);
    position: relative;
  }

  .card .bottom-section {
    margin-top: 15px;
    padding: 10px 5px;
  }

  .card .bottom-section .title {
    display: block;
    font-size: 17px;
    font-weight: bolder;
    color: white;
    text-align: center;
    letter-spacing: 2px;
  }

  .card .bottom-section .row {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }

  .card .bottom-section .row .item {
    flex: 50%;
    text-align: center;
    justify-content: center;
    padding: 5px;
    color: rgba(170, 222, 243, 0.721);
  }

  .card .bottom-section .row .item .big-text {
    font-size: 18px;
    display: block;
  }

  .card .bottom-section .row .item .regular-text {
    font-size: 10px;
  }

  .card .bottom-section .row .item .regular-text:nth-child(1) {
    font-size: 16px;
  }

  .card .bottom-section .row .item:nth-child(2) {
    border-left: 1px solid rgba(255, 255, 255, 0.126);
    // border-right: 1px solid rgba(255, 255, 255, 0.126);
  }`;

export default Card;
