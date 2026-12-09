// @expect ok
fn first_word(s: &String) -> usize {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return i;
        }
    }

    s.len()
}

fn main() {
    let mut s = String::from("hello world");

    let word = first_word(&s); // word nhận giá trị 5

    s.clear(); // xoá hết nội dung: s thành ""

    // word vẫn là 5, nhưng s không còn gì để dùng con số đó
    println!("word = {word}, s = \"{s}\"");
}
