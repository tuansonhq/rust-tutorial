// @expect ok
fn add_word(sentence: &mut String, word: &str) {
    sentence.push_str(" ");
    sentence.push_str(word);
}

fn main() {
    let mut sentence = String::from("Rust");
    add_word(&mut sentence, "an");
    add_word(&mut sentence, "toàn");
    println!("{sentence}");
}
