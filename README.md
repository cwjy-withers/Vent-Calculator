# Ventilation Calculator

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/computations-active-success)

A web-based tool designed for audiologists and hearing aid specialists to calculate ventilation requirements and effective hearing levels for various ear-tip types.

## 📖 Overview

The **Ventilation Calculator** simplifies the process of determining the impact of different ear-tip vents on low-frequency hearing (125Hz). By inputting a patient's hearing level and selecting a specific ear-tip type, the tool instantly calculates the resulting effective hearing level across multiple vent sizes (from XS to XXL).

This tool is based on the data provided in the **Widex Adaptation Guide (January 2024)**.

## ✨ Features

- **Dynamic Calculation**: Instantly updates results as you type the hearing level.
- **Multiple Ear-Tip Profiles**: Supports various ear-tip types including:
  - Classic Insert
  - ITE/CIC
  - Custom Hard & Soft Tips
  - Extended/Special Tips
- **Comprehensive Reference Table**: Displays:
  - Vent Level (Stängd - XXL)
  - Physical Diameter (mm)
  - Vent Effect/Attenuation (dB)
  - **Calculated Result** (dB HL)
- **Responsive Design**: Clean and accessible interface built with modern CSS.

## 🚀 Getting Started

Since this is a client-side static web application, no installation or build process is required.

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari).

### how to Run

1. Clone or download this repository.
2. Open the `index.html` file directly in your web browser.

## 🧮 How It Works

The calculator uses the following logic to determine the result:

$$ \text{Result} = \text{Patient Hearing Level} + \text{Vent Effect} $$

*Note: The "Vent Effect" is typically a negative value (attenuation), representing the reduction in gain or occlusion effect.*

## 🛠️ Built With

- **HTML5** - Semantic structure.
- **CSS3** - Custom styling (Vanilla CSS).
- **JavaScript (ES6+)** - Logic and dynamic table rendering.
- **Google Fonts** - [Inter](https://fonts.google.com/specimen/Inter) typeface.

## 📄 Data Source

All ventilation diameters and attenuation values are sourced from:
> **Widex Adaptation Guide** - January 2024

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
