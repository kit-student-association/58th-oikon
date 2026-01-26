'use client';

import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function FlowScreen() {
  return (
    <Screen id="flow" className="flowScreen">
      <ScreenLabel label="/flow" />
      <BackButton to="home" />
      <div className="flowTitle">flow</div>
      <div className="flowHeader">
        <div className="flowMainTitle">
          第58期学友会
          <br />
          追い出しコンパ
        </div>
        <div className="flowVenue">会場: ラグナヴェール金沢</div>
        <div className="flowAddress">石川県金沢市兼六町2-5</div>
        <a
          href="https://kanazawa.lagunaveil.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flowLink"
        >
          ラグナヴェール金沢 公式サイト
        </a>
      </div>
      <div className="flowSchedule">
        <div className="flowScheduleItem">
          <div className="flowTime">18:00~</div>
          <div>追い出しコンパ開始</div>
        </div>
        <div className="flowScheduleItem">
          <div className="flowTime">20:00~</div>
          <div>追い出しコンパ終了</div>
        </div>
        <div className="flowScheduleItem">
          <div className="flowTime">20:45~</div>
          <div>解散予定</div>
        </div>
      </div>
    </Screen>
  );
}
