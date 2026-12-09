// @expect ok
fn main() {
    let temperature = 10;

    let feeling = if temperature >= 30 {
        "nóng"
    } else if temperature >= 15 {
        "mát"
    } else {
        "lạnh"
    };

    println!("{temperature} độ: trời {feeling}");
}
