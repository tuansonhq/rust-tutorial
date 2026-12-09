// @expect ok
fn main() {
    let days = ["nhất", "hai", "ba"];
    let gifts = ["một chú chim đa đa", "hai chú chim gáy", "ba cô gà mái"];

    for day in 0..3 {
        println!("Ngày thứ {}, người thương tặng tôi:", days[day]);
        for gift in (0..day + 1).rev() {
            println!("  {}", gifts[gift]);
        }
    }
}
