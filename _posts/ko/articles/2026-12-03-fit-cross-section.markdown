---
layout: post
title: '방사선 평가에서의 에러율: Cross-Section과 FIT'
description: 방사선 평가에서 Cross-Section은 입자 조사량에 대한 소자의 SEE 발생 민감도를 뜻합니다. 반도체 분석에서 말하는 단면과의 차이, 에러율과 FIT의 관계를 설명합니다.
date: 2026-12-03 00:00:00 +0900
category: article
lang: ko
permalink: ko/article/:title.html
sub_category: Radiation Effects & Hardness Test
order: 2016
---

# 방사선 평가에서의 에러율: Cross-Section과 FIT

방사선 평가에서 Cross-Section은 입자를 조사했을 때 소자에서 특정 SEE가 발생하는 정도를 면적 단위로 나타낸 값입니다. 예를 들어 SEU Cross-Section은 조사한 입자 수에 비해 비트 반전이 얼마나 발생했는지를 보여 줍니다.

반도체 분석에서 Cross-Section은 소자를 잘라 내부 구조를 관찰한 단면을 뜻하기도 합니다. 같은 용어를 쓰지만, 방사선 시험 결과에 적힌 Cross-Section은 칩을 잘라 본 단면이나 칩 자체의 면적을 말하는 것이 아닙니다.

## Cross-Section 계산 방법

중이온 시험에서는 입자를 조사하면서 비트가 뒤집히는 SEU를 기록합니다. SEU 발생 건수를 조사한 입자의 누적량인 Fluence로 나누면 SEU Cross-Section을 구할 수 있습니다.

> SEU Cross-Section(σ) = SEU 발생 건수 ÷ Fluence

Fluence는 단위 면적당 누적 입자 수이며 단위는 입자/cm²입니다. 따라서 소자 하나를 기준으로 계산한 Cross-Section의 단위는 cm²/device입니다. 메모리처럼 비트별 민감도를 보고 싶다면 시험 대상 비트 수로 한 번 더 나누어 cm²/bit로 나타냅니다. 보고서에서 두 단위가 섞여 나오기도 하므로 비교할 때는 먼저 기준을 확인해야 합니다.

가령 Fluence가 10⁷개/cm²일 때 소자 하나에서 SEU가 10건 발생했다면 Cross-Section은 10⁻⁶ cm²/device입니다. 이 숫자를 칩 내부에서 에러가 나는 부분의 실제 면적으로 읽으면 곤란합니다. 조사한 입자 수와 관측된 에러 건수로 계산한 유효 단면적이기 때문입니다. [NASA의 SEE 평가 자료](https://foia.msfc.nasa.gov/sites/foia.msfc.nasa.gov/files/FOIA%20Docs/42/SLS-RQMT-019_SLSP-Electrical-Electronic-and-Electromechanical-%28EEE%29-Parts-Mgmt-and-Control-Requirements.pdf)도 이 값이 칩의 민감 영역과 관련은 있지만 그 면적과 동일하지는 않다고 설명합니다.

같은 소자라도 시험 조건이 바뀌면 값이 달라집니다. 중이온의 LET, 양성자의 에너지, 입사 각도, 소자의 전압과 동작 상태가 영향을 줍니다. 무엇을 에러로 세었는지도 중요합니다. SEU를 센 값과 SEL을 센 값은 이름만 같은 Cross-Section일 뿐, 서로 다른 현상을 측정한 결과입니다.

## 시간당 에러율 FIT (Failures In Time)

총 10억(10⁹)시간 동안 발생하는 Device의 예상 고장 횟수를 나타내는 단위입니다.

Cross-Section만으로는 우주에서 하루에 에러가 몇 번 날지 알 수 없습니다. 해당 궤도에서 소자에 도달하는 입자의 Flux, 즉 단위 면적에 단위 시간 동안 들어오는 입자의 수가 필요합니다. 입자 종류와 에너지에 따라 Flux도, 소자의 Cross-Section도 달라지므로 실제 예측에는 두 값의 스펙트럼을 함께 사용합니다.

입자 조건이 하나이고 Flux가 일정하다고 가정하면 시간당 예상 발생 건수는 Cross-Section과 Flux를 곱해 구할 수 있습니다. 앞에서 계산한 10⁻⁶ cm²/device에 같은 조건의 입자 Flux 10⁻³개/cm²·시간을 적용하면 10⁻⁹건/device·시간입니다.

이 수치는 10억 device-hours당 SEU 1건, 다시 말해 **1 FIT 상당의 SEU 발생률**입니다. FIT는 Failures In Time의 약자로, 10억 device-hours당 1건을 뜻합니다. 소자 하나가 10억 시간 뒤 반드시 고장 난다는 의미는 아닙니다. 앞의 계산 역시 단위를 설명하기 위해 입자 조건을 하나로 놓은 예시입니다. 실제 임무에서는 궤도, 차폐, 운용 조건을 반영해야 합니다.

여기서 ‘에러’가 무엇을 가리키는지도 따져 봐야 합니다. SEU 한 건은 ECC나 재시도로 복구될 수 있고, 시스템 기능에는 영향이 없을 수도 있습니다. 반면 SEL이나 SEB는 전류 상승이나 소자 손상으로 이어질 수 있습니다. 따라서 SEU 발생률을 FIT 단위로 환산한 수치를 그대로 시스템 고장률이라고 부를 수는 없습니다. 시험 결과를 인용할 때는 어느 이벤트의 발생률인지, 복구되지 않은 에러만 센 것인지 구분해 적는 편이 정확합니다.

### 참고 자료

- [NASA, *Single Event Effect Criticality Analysis*](https://nepp.nasa.gov/DocUploads/6D728AF0-2817-4530-97555B6DCB26D083/seecai.pdf)
- [NASA, *Test Method Standard—Microcircuits*, Method 1012](https://nepp.nasa.gov/docuploads/31ECBD46-FFA0-43AE-82C09A3B2B6FE26B/std883.pdf)
- [NASA SSRI, *Single Event Effects Testing*](https://s3vi.ndc.nasa.gov/ssri-kb/topics/40/?page=1)



{% assign current_order = page.order | plus: 0 %}

{% assign candidates = site.posts 
  | where: "sub_category", page.sub_category 
  | where: "lang", page.lang 
  | where_exp: "item", "item.url != page.url" 
%}

{% assign closest_posts = "" | split: "" %}

{% for offset in (1..1000) %}
  {% assign up = current_order | plus: offset %}
  {% assign down = current_order | minus: offset %}

  {% for post in candidates %}
    {% if post.order == up or post.order == down %}
      {% assign closest_posts = closest_posts | push: post %}
    {% endif %}
  {% endfor %}

  {% if closest_posts.size >= 7 %}
    {% break %}
  {% endif %}
{% endfor %}

{% assign related_posts = closest_posts | slice: 0, 7 %}

{% if related_posts.size > 0 %}
  <hr>
  <br>
  <h3>관련 글</h3>
  <ul>
    {% for post in related_posts %}
      <li><a href="{{ post.url }}">{{ post.title }}</a></li>
    {% endfor %}
  </ul>
{% endif %}
