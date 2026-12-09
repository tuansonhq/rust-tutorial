// @expect ok
fn main() {
    let hp: u8 = 250;

    println!("wrapping:    {}", hp.wrapping_add(10));
    println!("checked:     {:?}", hp.checked_add(10));
    println!("overflowing: {:?}", hp.overflowing_add(10));
    println!("saturating:  {}", hp.saturating_add(10));
}
