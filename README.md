# Ethan Wu · Engineering & Writing

[Portfolio](https://ethan527w.github.io/) · [中文版](https://ethan527w.github.io/zh-index.html) · [Research](https://ethan527w.github.io/studies.html) · [Writing](https://ethan527w.github.io/writing.html) · [Academic CV (PDF)](https://ethan527w.github.io/assets/Ethan_Wu_Academic_CV.pdf)

I build FPGA systems and study wearable robotics. This repository holds the English and Chinese editions of my website.

## Explore the experiments

- [TickFlow](https://ethan527w.github.io/tickflow.html) — Compare three FPGA captures and see when a missing message invalidates the order book. [Source and board report](https://github.com/ethan527w/TickFlow-v2/blob/master/docs/closeout.md)
- [Gait forecasting](https://ethan527w.github.io/gait.html) — Compare eight models on motion data from 16 people, holding out one person at a time. [Results by participant](https://github.com/ethan527w/FOG_Algorithm_Comparison_LOSOCV/blob/main/report_LOSOCV)
- [TAXI](https://ethan527w.github.io/taxi.html) — See how a deliberately injected receiver fault slipped through nine tests. [Upstream pull request](https://github.com/fpganinja/taxi/pull/50)

## Build the site

The live site is in [personal-site](personal-site/). With Node.js 22 and Python 3 installed, run

```sh
cd personal-site
npm run build
npm run check
npm run dev
```

Open [localhost:4173](http://127.0.0.1:4173/). See the [editing guide](personal-site/README.md) for content, translations, figures and the academic CV.

[GitHub Actions](.github/workflows/personal-site.yml) publishes only `personal-site/dist`. The original [Academic Pages](https://github.com/academicpages/academicpages.github.io) template remains at the repository root. Its [original instructions](https://github.com/ethan527w/ethan527w.github.io/blob/a98d9091ee7dcea7880beb5c789e3a8fe10a6b39/README.md) are preserved in Git history.
