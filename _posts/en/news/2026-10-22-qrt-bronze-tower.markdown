---
layout: post
title: "QRT Chairman Young-Boo Kim Receives Bronze Tower Order of Industrial Service"
description: QRT Chairman Young-Boo Kim received the Bronze Tower Order of Industrial Service at the 19th Semiconductor Day ceremony for his contributions to semiconductor reliability testing and the competitiveness of Korean chip companies.
date: 2026-10-22 00:00:00 +0900
category: news
permalink: /en/news/:title.html
lang: en
image: /assets/Articles/qrt-bronze-tower-2026.webp
---

# QRT Chairman Young-Boo Kim Receives Bronze Tower Order of Industrial Service

<p style="color: #666666">October 22, 2026</p>

<p style="text-align: center;">
  <img src="/assets/Articles/qrt-bronze-tower-2026.webp"
       alt="Group photo at the 19th Semiconductor Day ceremony"
       style="width: 100%; max-width: 700px; height: auto;">
</p>
<p style="font-size: 10px; color: gray; text-align: center;">The 19th Semiconductor Day ceremony (<a href="https://www.thelec.kr/news/articleView.html?idxno=64100">Photo: THE ELEC</a>)</p>

QRT Chairman Young-Boo Kim received the **Bronze Tower Order of Industrial Service** at the **19th Semiconductor Day ceremony**, held on October 21, 2026, at the Grand InterContinental Seoul Parnas. The award recognized his work in building semiconductor quality analysis and reliability testing capabilities and helping Korean chip companies strengthen their technical independence and competitiveness.

Kim has worked in the semiconductor industry for more than 40 years. Since taking the helm at QRT in 2014, he has expanded the company’s ability to test and analyze semiconductor quality and operating life.

## Helping Korean chip companies access reliability testing

QRT gives AI chip startups and smaller fabless companies access to testing facilities and technical advice when in-house equipment and specialists are hard to secure. Since joining a government-supported reliability program in 2018, QRT has advised more than 200 fabless companies.

QRT’s announcement also reports that the company invested approximately KRW 80 billion over the past three years to expand its testing equipment and research facilities. Its in-house developments include a system for verifying neutron-induced soft errors and RF-HTOL equipment for evaluating the operating life of RF semiconductors at high temperatures.

[Official QRT notice](https://www.qrtkr.com/en/customer/notice.php?bgu=view&idx=352) · [THE ELEC coverage](https://www.thelec.kr/news/articleView.html?idxno=64100)

{% assign current_lang = page.lang | default: 'ko' %}

{% assign news_candidates = site.posts
  | where_exp: "p", "p.categories contains 'news'"
  | where: "lang", current_lang
  | where_exp: "p", "p.url != page.url"
  | sort: "date"
  | reverse
%}

{% assign news_list = news_candidates | slice: 0, 5 %}

{% if news_list.size > 0 %}
  <hr>
  <br>
  <h3>
    {% if current_lang == 'en' %}
      Related News
    {% else %}
      관련 뉴스
    {% endif %}
  </h3>

  <ul class="related-news">
    {% for post in news_list %}
      <li>
        <a href="{{ post.url | relative_url }}">
          {{ post.title }}
          <span class="news-date" style="margin-left:8px; color:#888;">
            {{ post.date | date: "%Y-%m-%d" }}
          </span>
        </a>
      </li>
    {% endfor %}
  </ul>
{% endif %}
