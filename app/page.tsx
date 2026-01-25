import ScreenLabel from '@/components/ScreenLabel';
import baseStyles from './route-screen.module.css';
import flowStyles from '@/components/screens/FlowScreen.module.css';

export default function Home() {
  return (
    <main className={`${baseStyles.screen} ${flowStyles.flowScreen}`}>
      <ScreenLabel label="/" />
      <div className={flowStyles.flowTitle}>flow</div>
      <div className={flowStyles.flowHeader}>
        <div className={flowStyles.flowMainTitle}>
          第58期学友会
          <br />
          追い出しコンパ
        </div>
        <div className={flowStyles.flowVenue}>会場: ラグナヴェール金沢</div>
        <div className={flowStyles.flowAddress}>石川県金沢市兼六町2-5</div>
        <a
          href="https://kanazawa.lagunaveil.com/"
          target="_blank"
          rel="noopener noreferrer"
          className={flowStyles.flowLink}
        >
          ラグナヴェール金沢 公式サイト
        </a>
      </div>
      <div className={flowStyles.flowSchedule}>
        <div className={flowStyles.flowScheduleItem}>
          <div className={flowStyles.flowTime}>18:00~</div>
          <div>追い出しコンパ開始</div>
        </div>
        <div className={flowStyles.flowScheduleItem}>
          <div className={flowStyles.flowTime}>20:00~</div>
          <div>追い出しコンパ終了</div>
        </div>
        <div className={flowStyles.flowScheduleItem}>
          <div className={flowStyles.flowTime}>20:45~</div>
          <div>解散予定</div>
        </div>
      </div>
    </main>
  );
}
