---
name: "localhost"
description: "Design tokens extracted from http://localhost:8765/yugioh-card-ranking/"
colors:
  primary: "#E8B93C"
  secondary: "#2C3268"
  tertiary: "#141936"
  surface: "#0B0E1A"
  on-surface: "#F4F1E6"
typography:
  headline-display:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "41.6px"
    fontWeight: 700
    lineHeight: 1.3
  body-md:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "41.6px"
    fontWeight: 700
    lineHeight: 1.3
  headline-lg:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "22.4px"
    fontWeight: 700
    lineHeight: 1.7
  body-md-2:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label-md:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.7
  label-md-2:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label-lg:
    fontFamily: "Arial"
    fontSize: "15.2px"
    fontWeight: 700
  label-lg-2:
    fontFamily: "Arial"
    fontSize: "15.2px"
    fontWeight: 400
  body-md-3:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "15.2px"
    fontWeight: 400
    lineHeight: 1.7
  body-md-4:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "14.08px"
    fontWeight: 700
    lineHeight: 1.7
  body-md-5:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "14.08px"
    fontWeight: 400
    lineHeight: 1.7
  body-md-6:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "13.12px"
    fontWeight: 400
    lineHeight: 1.7
  label-lg-3:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "12.8px"
    fontWeight: 400
    lineHeight: 1.7
  body-md-7:
    fontFamily: "Hiragino Kaku Gothic ProN"
    fontSize: "12.8px"
    fontWeight: 400
    lineHeight: 1.7
spacing:
  base: "4px"
  xs: "4px"
  sm: "8px"
  md: "9.6px"
  lg: "11.2px"
  xl: "12.8px"
  xxl: "16px"
  xxxl: "20px"
  xxxxl: "24px"
rounded:
  sm: "8px"
  md: "16px"
  lg: "999px"
components:
  button-observed:
    backgroundColor: "{colors.primary}"
    textColor: "#1A1405"
    rounded: "{rounded.lg}"
    padding: "12.8px 25.6px"
    height: "53px"
  input-observed:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "11.2px 16px"
    height: "42px"
---

# Design System

## Overview
Design tokens extracted from localhost. The YAML front matter contains machine-readable values observed by Dembrandt when available; the sections below summarize the extracted evidence without redesigning or correcting the source site.

## Colors
- **Primary** (#E8B93C): Elected: recurring call-to-action background (--primary).
- **Secondary** (#2C3268): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Tertiary** (#141936): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **Surface** (#0B0E1A): Observed color token extracted from the site's palette, semantic CSS, or component styles.
- **On Surface** (#F4F1E6): Observed color token extracted from the site's palette, semantic CSS, or component styles.

## Typography
- **Headline Display**: Hiragino Kaku Gothic ProN, 41.6px, bold
- **Body Md**: Hiragino Kaku Gothic ProN, 41.6px, bold
- **Headline Lg**: Hiragino Kaku Gothic ProN, 22.4px, bold
- **Body Md 2**: Hiragino Kaku Gothic ProN, 16px, regular
- **Label Md**: Hiragino Kaku Gothic ProN, 16px, bold
- **Label Md 2**: Hiragino Kaku Gothic ProN, 16px, regular

## Layout
Observed spacing scale: 4px spacing scale.
- **Spacing tokens**: base 4px, xs 4px, sm 8px, md 9.6px, lg 11.2px, xl 12.8px, xxl 16px, xxxl 20px, xxxxl 24px

## Elevation & Depth
Observed box-shadow styles: rgba(0, 0, 0, 0.35) 0px 4px 16px 0px

## Shapes
Observed rounded-corner tokens: sm 8px, md 16px, lg 999px.

## Components
- **Buttons**: Observed sample with radius 999px, background #E8B93C, text #1A1405, padding 12.8px 25.6px, height 53px
- **Inputs**: Observed sample with 1px solid border, 999px radius, 42px height

<!-- dembrandt v0.48.0 -->
