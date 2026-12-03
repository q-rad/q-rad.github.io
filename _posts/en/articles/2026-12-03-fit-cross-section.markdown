---
layout: post
title: 'Error Rates in Radiation Testing: Cross-Section and FIT'
description: In radiation testing, a cross-section describes a device's susceptibility to a specified single-event effect. This article explains how it differs from a physical cross-section and how test data relate to error rates and FIT.
date: 2026-12-03 00:00:00 +0900
category: article
lang: en
permalink: en/article/:title.html
sub_category: Radiation Effects & Hardness Test
order: 2016
---

# Error Rates in Radiation Testing: Cross-Section and FIT

In radiation testing, a Cross-Section expresses how readily a specified single-event effect (SEE) occurs when particles strike a device. An SEU Cross-Section, for example, describes the number of bit upsets observed relative to the number of incident particles, using units of area.

In semiconductor failure analysis, “cross-section” can also mean a cut through a device that reveals its internal structure. That is a different use of the term. A Cross-Section reported in a radiation test is neither a cutaway view of the chip nor its physical die area.

## Calculating a Cross-Section

In a heavy-ion test, the device is irradiated while bit upsets are recorded. Dividing the number of SEUs by the particle Fluence gives the SEU Cross-Section.

> SEU Cross-Section (σ) = number of SEUs ÷ Fluence

Fluence is the cumulative number of incident particles per unit area, measured in particles/cm². For one device, the resulting Cross-Section is expressed in cm²/device. For a memory, dividing again by the number of bits under test gives a per-bit value in cm²/bit. The two should not be compared without checking which basis was used.

Suppose a device records 10 SEUs at a Fluence of 10⁷ particles/cm². Its SEU Cross-Section under those test conditions is 10⁻⁶ cm²/device. That number does not identify an actual 10⁻⁶ cm² region inside the chip where upsets occur. It is an *effective* area calculated from the particle exposure and observed events. [NASA's SEE guidance](https://foia.msfc.nasa.gov/sites/foia.msfc.nasa.gov/files/FOIA%20Docs/42/SLS-RQMT-019_SLSP-Electrical-Electronic-and-Electromechanical-%28EEE%29-Parts-Mgmt-and-Control-Requirements.pdf) notes that the Cross-Section may be related to the sensitive area of a die, but is not equal to it.

The value also changes with test conditions, including heavy-ion LET, proton energy, incidence angle, supply voltage and device operating state. The event being counted matters as well: an SEU Cross-Section and an SEL Cross-Section describe different effects.

## Error Rate and FIT (Failures In Time)

FIT expresses an expected event or failure rate per 10⁹ device-hours.

A Cross-Section alone cannot tell us how many errors a device will encounter per day in orbit. We also need the particle Flux at the device: the number of particles arriving per unit area per unit time. Both Flux and Cross-Section vary with particle species and energy, so an actual rate estimate uses the relevant particle spectrum and device response curve.

For a simplified case with one particle condition and a constant Flux, the expected hourly event rate is Cross-Section multiplied by Flux. Applying a Flux of 10⁻³ particles/cm²·hour to the 10⁻⁶ cm²/device Cross-Section above gives 10⁻⁹ SEUs/device·hour.

That is one SEU per billion device-hours, or an SEU event rate equivalent to 1 FIT. It does not mean that one particular device will fail after a billion hours. The calculation only illustrates the units; an estimate for a real mission must account for orbit, shielding and operating conditions.

The word “event” matters here. An SEU may be corrected by ECC or a retry without affecting the system. SEL or SEB can lead to excessive current or device damage. An SEU event rate expressed in FIT is therefore not automatically a system failure rate. A reported FIT value should say which events were counted and whether recoverable errors were included.

### References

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
  <h3>Related Articles</h3>
  <ul>
    {% for post in related_posts %}
      <li><a href="{{ post.url }}">{{ post.title }}</a></li>
    {% endfor %}
  </ul>
{% endif %}
