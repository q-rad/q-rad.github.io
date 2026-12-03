---
layout: post
title: "김영부 큐알티 회장, 반도체의 날 동탑산업훈장 수상"
description: 김영부 큐알티 회장이 제19회 반도체의 날 기념식에서 반도체 신뢰성 평가 기반 구축과 국내 기업의 기술 경쟁력 강화에 기여한 공로로 동탑산업훈장을 받았습니다.
date: 2026-10-22 00:00:00 +0900
category: news
permalink: /ko/news/:title.html
lang: ko
image: /assets/Articles/qrt-bronze-tower-2026.webp
---

# 김영부 큐알티 회장, 반도체의 날 동탑산업훈장 수상

<p style="color: #666666">2026년 10월 22일</p>

<p style="text-align: center;">
  <img src="/assets/Articles/qrt-bronze-tower-2026.webp"
       alt="제19회 반도체의 날 기념식 단체 사진"
       style="width: 100%; max-width: 700px; height: auto;">
</p>
<p style="font-size: 10px; color: gray; text-align: center;">제19회 반도체의 날 기념식 (<a href="https://www.thelec.kr/news/articleView.html?idxno=64100">사진 출처: 디일렉</a>)</p>

김영부 큐알티(QRT) 회장이 2026년 10월 21일 그랜드 인터컨티넨탈 서울 파르나스에서 열린 **제19회 반도체의 날 기념식**에서 **동탑산업훈장**을 받았습니다. 반도체 품질 분석과 신뢰성 평가 기반을 구축하고, 국내 반도체 기업의 기술 자립과 경쟁력 강화에 기여한 공로를 인정받았습니다.

김 회장은 반도체 업계에서 40여 년간 일해 왔으며, 2014년부터 큐알티를 이끌며 반도체의 품질과 수명을 검증하는 시험·분석 역량을 키워왔습니다.

## 국내 반도체 기업의 신뢰성 평가 지원

큐알티는 자체 시험 장비나 전문 인력을 확보하기 어려운 AI 반도체 스타트업과 중소 팹리스 기업에 시험 인프라와 기술 자문을 제공해 왔습니다. 2018년부터 신뢰성 기반 활용지원 사업에 참여해 200곳이 넘는 팹리스 기업에 기술 자문을 제공했습니다.

또한 공지에 따르면 큐알티는 최근 3년간 약 800억 원을 투자해 신뢰성 분석 장비와 연구시설을 확충했습니다. 중성자에 의한 반도체 소프트에러를 검증하는 시스템과 RF 반도체의 고온 동작 수명을 평가하는 RF-HTOL 장비도 자체 개발했습니다.

[큐알티 공식 공지](https://www.qrtkr.com/kr/customer/notice.php?bgu=view&idx=351) · [디일렉 보도 원문](https://www.thelec.kr/news/articleView.html?idxno=64100)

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
