# Reverse the lines of a file

![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/isyaweb-a11y/reverse-lines-1229/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/isyaweb-a11y/reverse-lines-1229/reward.svg)

Entry for the make.fun bounty
[First to pass: reverse the lines of a file](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c).

`main.ts` is a Node 22 program that writes a text file's lines in
reverse order, byte for byte. It never decodes the file as text: a
line ends at the newline byte `0x0A` and nowhere else, so carriage
returns, byte-order marks, NUL bytes, combining marks and characters
outside the basic plane keep exactly the bytes they arrived with. A
newline at the end of the file ends its last line; a last line with
no newline still gets one in the answer. An empty input gives an
empty answer.

Run it either way:

```sh
node main.ts <input-file>   # answer to standard output
node main.ts                # /input/<id>.in -> /output/<id>.out
```

The second form honours `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR`. Line starts are collected in one typed array
and the answer is assembled in a single buffer, so a file of
1,000,000 lines reverses in a fraction of a second.

## License

MIT — see [LICENSE](LICENSE).
