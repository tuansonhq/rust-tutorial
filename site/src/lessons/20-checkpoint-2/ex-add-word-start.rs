// @expect compile_fail E0308
fn add_word(sentence: &mut String, word: &str) {
    sentence.push_str(" ");
    sentence.push_str(word);
}

fn main() {
    let sentence = String::from("Rust");
    add_word(sentence, "an");
    add_word(sentence, "toàn");
    println!("{sentence}");
}
