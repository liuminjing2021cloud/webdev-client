import Link from "next/link";
export default function TOC() {
  return (
    <nav aria-label="Labs navigation">
      <p>Minjing Liu</p>
      <a href="https://github.com/liuminjing2021cloud/webdev-client" target="_blank" rel="noreferrer">GitHub Repository</a><br />
      <Link href="/labs" id="wd-home-link">Home</Link><br />
      <Link href="/labs/lab1">Lab 1</Link><br />
      <Link href="/labs/lab2">Lab 2</Link><br />
      <Link href="/labs/lab3">Lab 3</Link><br />
      <Link href="/labs/lab4">Lab 4</Link><br />
      <Link href="/labs/lab5">Lab 5</Link><br />
      <Link href="/labs/lab6">Lab 6</Link><br />
      <Link href="/" id="wd-kambaz-link">Kambaz</Link><br />
      <Link href="/book/ch1" id="wd-toc-book-link">Chapter 1</Link>
    </nav>
  );
}

