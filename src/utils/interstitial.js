import { Capacitor } from '@capacitor/core'

// 전면 광고 한 편 (내 용지로 추천받기 결과 직전). 닫히거나 못 띄우면 그냥 넘어감 — 광고 때문에 기능이 막히면 안 됨
// .env 의 VITE_ADMOB_INTERSTITIAL_ID / _ANDROID 가 실제 광고 단위. 개발 빌드에서 비어 있으면 구글 테스트 광고,
// 배포 빌드에서 비어 있으면 광고를 띄우지 않음 (테스트 광고가 스토어에 나가지 않게)
const ANDROID = Capacitor.getPlatform() === 'android'
const TEST_ID = ANDROID ? 'ca-app-pub-3940256099942544/1033173712' : 'ca-app-pub-3940256099942544/4411468910' // 구글 공식 테스트 ID
const REAL_ID = ANDROID ? import.meta.env.VITE_ADMOB_INTERSTITIAL_ID_ANDROID : import.meta.env.VITE_ADMOB_INTERSTITIAL_ID

export async function showInterstitial() {
  if (!Capacitor.isNativePlatform() || import.meta.env.VITE_NO_ADS) return
  if (!REAL_ID && import.meta.env.PROD) return
  const handles = []
  try {
    const { AdMob, InterstitialAdPluginEvents: E } = await import('@capacitor-community/admob')
    await AdMob.prepareInterstitial({ adId: REAL_ID || TEST_ID, isTesting: !REAL_ID })
    await new Promise(resolve => {
      setTimeout(resolve, 60000) // 이벤트가 안 와도 1분 뒤엔 넘어감
      Promise.all([E.Dismissed, E.FailedToShow].map(ev => AdMob.addListener(ev, resolve)))
        .then(hs => { handles.push(...hs); return AdMob.showInterstitial() })
        .catch(resolve)
    })
  } catch { /* 광고를 못 불러와도 결과는 보여 줌 */ }
  handles.forEach(h => h.remove())
}
