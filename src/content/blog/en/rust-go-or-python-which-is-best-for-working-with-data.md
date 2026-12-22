---
title: "Rust, Go, or Python: which is best for working with data?"
description: "Python to explore, Go to become a service, Rust when mistakes are expensive. What changes between them in spreadsheets, CSV, dependencies, and validation."
publishedAt: 2026-12-22
locale: en
translationKey: rust-go-python-qual-e-melhor
category: analise
tags: [Rust, Go, Python, XLSX, CSV, Data, Dependencies]
---

If the task is to open a spreadsheet, fix some columns, and produce another file, I would choose **Python**.

If it is going to become a service that receives files every day, **Go**.

If a wrong value can travel through the system and cause a loss, **Rust**.

No single one is best in all three situations. There is a trade between productivity, dependencies, and guarantees:

| | Python | Go | Rust |
| --- | --- | --- | --- |
| Spreadsheet (XLSX) | the best for analysis | the best for generating in a service | great for reading, limited for editing |
| CSV | few lines of code, more memory | comes with the language | fast and typed |
| Dependencies | easy to install, hard to maintain | few | predictable, but many |
| Build | almost none | fast | slow |
| Type error | shows up while running | partly at compile time | almost all at compile time |

## Spreadsheets and CSV

**Python** gets to the result first. With `pandas`, reading, joining, and grouping take three lines. The limit is memory: a large file has to be read in chunks or go to another tool, such as Polars.

**Go** reads CSV line by line with the standard library, so memory use is predictable. For XLSX, [Excelize](https://xuri.me/excelize/) reads and writes formulas, styles, and charts. It takes more code than pandas and less work to deploy.

**Rust** takes each line of the [CSV](https://docs.rs/csv/latest/csv/) straight into a typed `struct`, and [calamine](https://docs.rs/calamine/latest/calamine/) reads almost every Excel format. For editing a spreadsheet while keeping its look, the options are weaker.

## Measuring the same task

I wrote the same program in all three: read an orders file, keep the paid ones, and add up the total per customer. The shorter the bar, the better.

**CSV with 1 million rows, in seconds**

<ul class="bars">
  <li style="--size: 27.9%">
    <span class="bar-label">Go <small>encoding/csv</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0.19 s</span>
  </li>
  <li style="--size: 30.9%">
    <span class="bar-label">Rust <small>csv + Serde</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0.21 s</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python <small>pandas</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0.68 s</span>
  </li>
</ul>

**XLSX with 100 thousand rows, in seconds**

<ul class="bars">
  <li style="--size: 3.8%">
    <span class="bar-label">Rust <small>calamine</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0.22 s</span>
  </li>
  <li style="--size: 18.9%">
    <span class="bar-label">Python <small>pandas + calamine</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">1.11 s</span>
  </li>
  <li style="--size: 19.5%">
    <span class="bar-label">Go <small>Excelize</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">1.14 s</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python <small>pandas + openpyxl, the default</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">5.86 s</span>
  </li>
</ul>

**Peak memory, reading the CSV**

<ul class="bars">
  <li style="--size: 2.6%">
    <span class="bar-label">Rust</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">5 MB</span>
  </li>
  <li style="--size: 8.2%">
    <span class="bar-label">Go</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">16 MB</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">195 MB</span>
  </li>
</ul>

On CSV, Go and Rust are practically tied, and Python loses by half a second. For a task you run once, that does not even pay for the time spent writing the code.

On the spreadsheet, the **library** mattered more than the language: changing one option in pandas made Python five times faster, level with Go.

The difference that does not go away is **memory**. Pandas loads the whole file; Go and Rust go line by line.

## Where the project starts to cost

In **Python**, installing is easy and reproducing is hard. Without a *lock* file, "it works on my machine" shows up early.

In **Go**, CSV, JSON, HTTP, and tests are already there. The result is a binary that runs without installing anything on the server.

In **Rust**, `Cargo.lock` pins everything, but the price shows up in build time and on disk: a simple project can easily end up weighing **2 to 12 GB**. Almost all of it sits in the `target` folder. `cargo clean` gives the space back, and the next build starts from zero.

## Who warns you when the data is wrong

In **Python**, a column can disappear or change type, and you only find out by running it. `pydantic` and `pandera` solve this, as long as the team decides to use them.

In **Go**, the `struct` makes the format clear, but a field that did not arrive becomes zero or an empty string without a warning. The rules are up to you.

In **Rust**, what may be missing is an `Option` and what may fail is a `Result`. The compiler makes you handle both.

None of them knows whether the invoice adds up or whether the customer exists. That is still **rules and tests**, in any language.

## Which one would I choose?

If I don't know the problem yet, I start with **Python**. When the format settles and the routine becomes infrastructure, I consider **Go**, the best balance of the three. **Rust** from the start, only when performance, memory, or type guarantees are already requirements, not wishes.

**The best language is not the one that processes the first spreadsheet fastest. It is the one that makes the hundredth change predictable.**

<p class="note">Median of five runs in random order, on my Windows computer, including program startup time. 43 MB CSV and 3 MB XLSX, with five columns. Python 3.12 with pandas 3.1, Go 1.27 with Excelize 2.11, and Rust 1.99 with calamine 0.40. For XLSX, calamine in Rust loads the whole sheet.</p>
