---
permalink: /
title: "Zhaowang Wu"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<style>
.page__content h2 { margin-top: 2.15rem; padding-bottom: .4rem; border-bottom: 1px solid rgba(110, 125, 145, .28); font-size: 1.45em; scroll-margin-top: 96px; }
.page__content h3 { font-size: 1.06em; margin-top: 1.1rem; }
.page__content .research-item { margin: 0 0 1rem; padding: .85rem 0 .9rem; border-bottom: 1px solid rgba(110, 125, 145, .2); line-height: 1.55; }
.page__content .research-item > strong { color: #27608b; }
.page__content .research-item p { font-size: .95em; }
.author__avatar img { aspect-ratio: 1 / 1; object-fit: cover; object-position: center 32%; }
.page__content a { text-underline-offset: .16em; }
.page__content li { margin-bottom: .35em; }
.page__content details.internship { margin: 0 0 .7rem; border: 1px solid rgba(110,125,145,.28); border-radius: 5px; }
.page__content details.internship summary { cursor: pointer; padding: .7rem .9rem; line-height: 1.5; }
.page__content details.internship summary:hover { background: rgba(110,125,145,.08); }
.page__content details.internship summary small { color: inherit; opacity: .8; }
.page__content details.internship ol { padding: 0 1rem .8rem 2.6rem; margin: 0; }
.page__content details.internship li { margin: .6rem 0; }
@media (prefers-color-scheme: dark) { .page__content .research-item > strong { color: inherit; } }
</style>

## About Me

I am an M.S. student in **Artificial Intelligence** at the College of Electronics and Information Engineering, [Sichuan University](https://www.scu.edu.cn/). I received my undergraduate education in Digital Media Technology at Chengdu University of Technology, ranking **2nd out of 204** students in my major.

My research interests include **Time Series Forecasting**, **Multimodal Large Language Models (MLLMs)**, **Image Aesthetic Assessment (IAA)**, and **Recommender Systems**.

**I am actively applying for Ph.D. positions for Fall 2028.**

Feel free to contact me at [wuzhaowang@stu.scu.edu.cn](mailto:wuzhaowang@stu.scu.edu.cn).

## News

- **2026.12** — ARM was released as an [arXiv preprint](https://arxiv.org/abs/2612.01149).
- **2026.10** — Less is More was published in [Knowledge-Based Systems](https://doi.org/10.1016/j.knosys.2026.116880) (online in August 2026).
- **2026.07** — TimeSeed was published in [ICML 2026](https://proceedings.mlr.press/v306/wu26l.html) (accepted in May 2026).
- **2025.12** — CTNet was published in [Journal of Hydrology](https://doi.org/10.1016/j.jhydrol.2025.134125).
- **2024.08** — GRATB was published in [IEEE Access](https://doi.org/10.1109/ACCESS.2024.3447747).

## Education

- **Sichuan University** — M.S., Artificial Intelligence (current)
- **Chengdu University of Technology** — B.S., Digital Media Technology, rank: **2/204**

## Publications

<div class="research-item"><strong>ARM: Aligning Rewards with Metrics for Image Aesthetic Assessment</strong><br><span><strong>Zhaowang Wu</strong> (first author)</span><br><em>arXiv preprint, 2026</em> &nbsp; <a href="https://arxiv.org/abs/2612.01149">[arXiv]</a><p style="margin:.5em 0 0;">Counterfactual Correlation Policy Optimization aligns reinforcement-learning rewards with PLCC and SRCC for image aesthetic assessment.</p></div>
<div class="research-item"><strong>TimeSeed: Effective Time Series Forecasting with Sparse Endogenous Variables</strong><br><span><strong>Zhaowang Wu</strong> (first author)</span><br><em>ICML 2026 (CCF A)</em> &nbsp; <a href="https://proceedings.mlr.press/v306/wu26l.html">[Paper]</a><p style="margin:.5em 0 0;">Time-frequency aggregation and adaptive multi-scale reconstruction enable forecasting from extremely sparse endogenous observations.</p></div>
<div class="research-item"><strong>Less is More: Challenging the Necessity of Full Endogenous History Context in Time Series Forecasting</strong><br><span><strong>Zhaowang Wu</strong> (first author)</span><br><em>Knowledge-Based Systems, 2026</em> &nbsp; <a href="https://doi.org/10.1016/j.knosys.2026.116880">[Paper]</a><p style="margin:.5em 0 0;">Examines whether reliable forecasts can be made with minimal endogenous history and complete exogenous variables.</p></div>
<div class="research-item"><strong>CTNet: A Hybrid Capsule-Transformer Network for Daily Runoff Forecasting</strong><br><span><strong>Zhaowang Wu</strong> (first author)</span><br><em>Journal of Hydrology, 2025</em> &nbsp; <a href="https://doi.org/10.1016/j.jhydrol.2025.134125">[Paper]</a><p style="margin:.5em 0 0;">Combines capsule networks and Transformers to model local patterns and global dependencies in daily runoff.</p></div>
<div class="research-item"><strong>An Innovative Personalized Recommendation Approach Based on Deep Learning and User Review Content</strong><br><span><strong>Zhaowang Wu</strong> (first author)</span><br><em>IEEE Access, 2024</em> &nbsp; <a href="https://doi.org/10.1109/ACCESS.2024.3447747">[Paper]</a><p style="margin:.5em 0 0;">Combines sequential modeling, review-content representations and adaptive gated fusion for personalized recommendations.</p></div>


## Industry Experience

<details class="internship">
<summary><strong>OPPO</strong> — Multimodal LLM Intern · Visual Understanding Group <small>(Aug–Nov 2025)</small></summary>
<ol>
<li><strong>Aesthetic scoring head:</strong> Replaced the final classification head of an MLLM with a scoring head. Constructed contrastive pairs from 20,000 internal aesthetic-rating samples across 18 dimensions (bounding-box size, resolution, subject proportion, lighting ratio, timing, etc.). Built chosen/middle/rejected pairs with score margins reflecting different degradation severities; used generative approaches for dimensions such as timing and conventional methods for resolution. Trained the model and evaluated it on 100 test images. Expanded the original 18 dimensions to 19, splitting box and subject size into large/small categories and removing ambiguously defined dimensions such as AIGC.</li>
<li><strong>RL-based image aesthetic assessment:</strong> Existing RL-based IAA methods typically use the Thurstone model for relative ranking rewards, which do not directly align with PLCC and SRCC used at evaluation. Proposed Counterfactual Correlation Policy Optimization to improve the GRPO reward design by incorporating PLCC and SRCC directly. Constructed cross-image score lists and used leave-one-out counterfactual replacement to compute the contribution of each response to overall correlation, turning list-wise metrics into response-wise rewards. Also employed absolute score error and format rewards. Completed experiments; the work was released as ARM on arXiv in December 2026.</li>
</ol>
</details>

<details class="internship">
<summary><strong>Hikvision</strong> — Multimodal LLM Intern · Vertical Application Group <small>(Jun–Aug 2025)</small></summary>
<ol>
<li><strong>Urban-management inspection:</strong> Worked on nine visual detection tasks, such as hanging clothes and broken manhole covers. The Glan1.5 vision-language model showed confidence collapse after SFT; prompt optimization, temperature scaling and Platt scaling yielded almost no F1 improvement. Reproduced OPA-DPO using original images as chosen samples and random masks covering 30% of pixels as rejected samples; F1 on bagged-garbage data rose from 0.852 to 0.883. Extended DPO using original/GT-masked images, images without boxes/hallucinated boxes, images with boxes/low-IoF false boxes, and online random masks. Relative to SFT, DPO improved F1 from 0.771 to 0.823 on data depicting people using vehicles for commercial activities.</li>
<li><strong>Kneeling detection:</strong> Reproduced HALP hallucination detection and its GAD classification head, raising Qwen3-VL-4B-Instruct F1 from 0.707 to 0.743. Reproduced GRPO-based RLCR, prompting explicit confidence scores and combining confidence-calibration, format and RLVR rewards; F1 improved from 0.776 to 0.798 relative to SFT.</li>
<li><strong>Power-line inspection:</strong> The team built an MQ-GDINO annotation pipeline for foreign objects hanging on electrical equipment: 56,600 annotated inspection images (1280 × 736), 446,000 candidate boxes (score &gt; 0.15), 22,000 high-confidence boxes (score &gt; 0.5), and 18,000 valid images. Defined 14 broad and 30 fine-grained categories, merging original boxes with high-confidence DINO boxes (IoU &gt; 0.65). My mentor completed the first two stages; I was responsible for expanding the corpus and SFT. Used Qwen3.6-27B to enrich detections with structured category, position, electrical-equipment, hanging-state and reporting fields, targeting 15,000 curated samples. Applied InfoMap clustering (threshold 0.8, 13,819 clusters) and stratified sampling rather than uniform one-per-cluster sampling, obtaining 24,000 samples for human review. SFT on Qwen3.5-4B improved F1 from 0.771 to 0.843 compared with SFT on all 56,600 images.</li>
<li><strong>Automatic prompt optimization:</strong> Built a website with a text-only main agent optimizing prompts and an image-aware agent analyzing false positives. The evaluated model returns F1; the image agent summarizes errors, and the main agent revises the prompt using that analysis.</li>
<li><strong>Pass@K data selection:</strong> Built a GRPO data-selection pipeline using SFT checkpoints from multiple training stages. Ran batch inference with eight candidates per sample, set IoU threshold to 0.3, divided data into difficult and learnable samples, then performed GRPO and SFT.</li>
</ol>
</details>

<details class="internship">
<summary><strong>SeaArt.ai</strong> — Search &amp; Recommendation Intern <small>(Dec 2, 2024–Apr 30, 2025)</small></summary>
<ol>
<li><strong>SeaSoul post feed:</strong> Implemented four recall channels (popular, latest, U2U2U and behavior-sequence vector recall). Independently trained a DIN fine-ranking model with a 1:15 positive-to-negative ratio and AUC 0.598. Built Triton image-side serving with TensorRT acceleration; deployed to full traffic. A one-week 50% A/B test improved UVCTR and PVCTR over the prior ranking formula; inference took 70 ms. Coarse ranking capped posts per user at five and filtered competitor, graphic and duplicate posts. Re-ranking capped K-pop posts at 10% and interleaved video/non-video posts. Generated post embeddings with Qwen3-VL using text only.</li>
<li><strong>SeaSoul digital-human recommendations:</strong> Adapted recommendations to app language. Used an API to tag the language of the first message of 480,000 digital humans; filtered language tags during Milvus recall and categorized popular fallback data in Redis by language.</li>
<li><strong>SeaSoul user matching:</strong> Recalled three user lists (liked, chatted with and followed), then similar users. Cached Firebase user status using a background scheduled thread. Built U2U2U pools for online, 24-hour offline and 48-hour offline users and a Redis fallback pool of users with chat histories. Selected pools based on daily match count: online first for the first five rounds, then random offline pools. Excluded blocked and official accounts, prevented duplicate matches, and capped each user&#x27;s matches at five per day.</li>
<li><strong>Region-specific user matching:</strong> Built three U2U2U pools without match_count. Prioritized U2U2U online, online fallback, U2U2U 24h offline, 24h fallback, U2U2U 48h offline and 48h fallback. Queried Elasticsearch in batches of 200 for continent, stopping at pageSize; randomly selected users in each pool to avoid timeouts.</li>
<li><strong>Immersive video feed:</strong> Enabled entry from video posts in the post feed. Implemented four recall channels (latest, popular, other works by the selected author, and vector recall for the selected video), ranked by popularity ((likes + comments)/time), and multiplied by channel weights to determine final scores. Deployed to production.</li>
<li><strong>Post deduplication and tagging:</strong> Search-dumper consumed Pub/Sub messages and retrieved post data. Added an image/video deduplication endpoint to vector retrieval taking post ID and URL; extracted the first frame of videos, generated 384-dimensional ViT embeddings, and retrieved nearest neighbors from Milvus. Returned False and the closest post ID when similarity exceeded the threshold; otherwise inserted the vector and returned True. Search-dumper marked duplicates with type=dedup in Elasticsearch.</li>
<li><strong>Main-site guest feed:</strong> Selected clusters with new_ratio ≥ 1.2. Grouped US, JP and BR individually and remaining countries by continent. Ranked items by normalized log(1+like_cnt) × new_ratio, where new_ratio is the country&#x27;s cluster proportion divided by the global cluster proportion. Wrote results into Redis daily.</li>
<li><strong>Main-site digital-human, model and AI-app feeds:</strong> Combined behavior-sequence vector recall with Bloom-filter and usage-based filtering, and distributed content by user NSFW level. Inserted PGC IDs supplied by operations and stored them in Redis via a daily task.</li>
<li><strong>Main-site home feed:</strong> Retrieved each user&#x27;s NSFW visibility level and historical behavior sequences for digital humans, models and AI apps; carried out vector recall, filtered NSFW content as appropriate, and applied usage-based, Bloom-filter and low-quality-content filtering.</li>
<li><strong>AI search:</strong> Used an LLM for intent recognition and function calls to downstream recommendation and search service APIs.</li>
<li><strong>Character World:</strong> Implemented popular, latest, user-asset and name-pinyin recall.</li>
<li><strong>Routine engineering:</strong> Implemented strategy projects (scheduled Redis updates) and optimized the search engine.</li>
</ol>
</details>

<details class="internship">
<summary><strong>Changhong AI Research (CHAIR)</strong> — Speech Algorithm Intern <small>(May–Aug 2024)</small></summary>
<ol>
<li><strong>CosyVoice2 acceleration:</strong> CosyVoice2 supports streaming but originally provided a synchronous vLLM engine. Used asynchronous vLLM to improve language-model throughput under concurrency, with multiple flow-matching instances. Tests handled 12 concurrent requests with first-packet latency within one second; used the smaller MeloTTS model to offload excess traffic.</li>
<li><strong>Index-TTS acceleration:</strong> Used Triton to accelerate index-tts-vllm, enabling multiple instances of the language model and BigVGAN. Tests handled eight concurrent requests with first-packet latency within one second; non-streaming inference remained slow.</li>
<li><strong>Spark-TTS fine-tuning:</strong> Fine-tuned the LLM component of Spark-TTS using Axolotl.</li>
<li><strong>Spark-TTS tokenizer reproduction:</strong> Attempted to reproduce the tokenizer-training procedure from the paper; encoding consistently lost one audio frame and the reconstructed output was misaligned, so reproduction was unsuccessful.</li>
<li><strong>Speech-data preparation:</strong> Performed routine audio-data cleaning and used other models to clone different child-voice timbres for subsequent training.</li>
</ol>
</details>

## Honors and Awards

- **2026.10** — National Scholarship (Graduate)
- **2026.09** — Second-Class Graduate Scholarship, Sichuan University
- **2024.10** — National Scholarship (Undergraduate)
- **2024.07–08** — Second Prize, China Collegiate Computer Design Competition (National) <a href="{{ '/files/certificates/computer-design-national-2024.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2024.05** — First Prize, Sichuan Collegiate Computer Design Competition <a href="{{ '/files/certificates/computer-design-sichuan-2024.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2024.05** — Chinese Invention Patent: Personalized Recommendation Method Based on Deep Learning and User Review Content (CN 117851688 B) <a href="{{ '/files/certificates/recommendation-patent.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2024.04** — Industrial Internet Platform Development Engineer, Junior Level
- **2024.02** — Software Copyright: One-Stop Interactive Service Platform Based on RBP Binding-Site Recognition V1.0 <a href="{{ '/files/certificates/rbp-software-copyright.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2024** — First Prize, Chengdu University of Technology Sports Meeting, Aerobics
- **2023.12** — Third Prize, 18th Challenge Cup National College Student Extracurricular Academic and Technological Works Competition <a href="{{ '/files/certificates/challenge-cup-national-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.12** — Outstanding Student, Chengdu University of Technology (2022–2023) <a href="{{ '/files/certificates/outstanding-student-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.12** — Silver Award, Sichuan International College Students' Innovation Competition <a href="{{ '/files/certificates/innovation-sichuan-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.08** — Second Prize, China Computer Games Tournament, Hex <a href="{{ '/files/certificates/computer-games-hex-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.08** — Third Prize, China Computer Games Tournament, NoGo <a href="{{ '/files/certificates/computer-games-go-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.06** — Second Prize, 2nd Science and Education Cup, Yibin College Students' Innovation and Entrepreneurship Competition <a href="{{ '/files/certificates/yibin-innovation-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.05** — Grand Prize, 17th Challenge Cup Sichuan Provincial Competition <a href="{{ '/files/certificates/challenge-cup-sichuan-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.05** — Second Prize, 10th Datang Cup, Sichuan Region, Undergraduate Group B <a href="{{ '/files/certificates/datang-cup-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>
- **2023.04** — Second Prize, 14th Lanqiao Cup, Sichuan Region, C/C++ Group B
- **2023.04** — Excellence Award, Algorithm Competition for College Students, University Group B <a href="{{ '/files/certificates/algorithm-competition-2023.png' | relative_url }}" target="_blank" rel="noopener noreferrer">[PNG]</a>

## Academic Service

- Conference reviewer — **International Conference on Machine Learning (ICML)**
- Conference reviewer — **Conference on Neural Information Processing Systems (NeurIPS)**

