// @expect ok
fn main() {
    let temperature = 10;

    let feeling = if temperature >= 30 { "nóng" } else { "mát" };

    println!("{temperature} độ: trời {feeling}");
}
