title: Post Event
new-page: true
on-arrival: {!
var newWeek = (Q.week_actions >= 1 && Q.current_player >= Q.n_players);
if (newWeek) {
    Q.urban_supply_ratio = Q.food_demand_urban ? Q.food_supply_urban / Q.food_demand_urban : 0;
    ["monthly_inflation", "unemployed", "hunger", "gdp_index", "industry_gdp", "ag_gdp", "trade_gdp", "government_gdp", "factory_utilization", "civilian_transport", "investor_confidence", "black_market", "food_production", "urban_supply_ratio", "urban_stockpile", "rural_hunger", "soldier_hunger"].forEach(function(k) { Q['last_' + k] = Q[k]; });
}
Q.last_advisor_action = 0;
Q.last_cabinet_action = 0;
// make sure no stat is below 0.
for (var c of Q.classes) {
    for (var party of Q.parties) {
        if (Q[c+'_'+party] < 0) {
            Q[c+'_'+party] = 0;
        }
    }
}


// LEADERS

Q.leaders = {};
// Bolsheviks
Q.leaders.None = { auctoritas: 1, administration: 1, idealogism: 1, military: 1, economic: 1, partyorg: 1, diplomacy: 1, culture: 1, legalism: 1, nationalities: 1, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Vacant = { auctoritas: 1, administration: 1, idealogism: 1, military: 1, economic: 1, partyorg: 1, diplomacy: 1, culture: 1, legalism: 1, nationalities: 1, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Skvortsov = { auctoritas: 2.5, administration: 2, idealogism: 1, military: 1, economic: 2.5, partyorg: 3, diplomacy: 1, culture: 1, legalism: 1.5, nationalities: 1, faction: "Leninist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Lenin = { auctoritas: 6, administration: 5, idealogism: 5, military: 2, economic: 3.5, partyorg: 4, diplomacy: 3.5, culture: 2, legalism: 3, nationalities: 3, faction: "Leninist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Trotsky = { auctoritas: 5, administration: 5, idealogism: 5, military: 5, economic: 3, partyorg: 3.5, diplomacy: 3.5, culture: 1.5, legalism: 2, nationalities: 1, faction: "Leftist", sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Krylenko = { auctoritas: 3, administration: 3, idealogism: 2, military: 4, economic: 2, partyorg: 3, diplomacy: 1, culture: 1, legalism: 4, nationalities: 1, faction: "Leninist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Lunacharsky = { auctoritas: 3.5, administration: 4, idealogism: 4, military: 1, economic: 2, partyorg: 2, diplomacy: 3, culture: 5, legalism: 2, nationalities: 1.5, faction: "Moderate", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Rykov = { auctoritas: 4, administration: 5, idealogism: 2, military: 2, economic: 4, partyorg: 3, diplomacy: 2.5, culture: 1.5, legalism: 2.5, nationalities: 1.5, faction: "Moderate", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Nogin = { auctoritas: 3, administration: 3.5, idealogism: 2, military: 2, economic: 3.5, partyorg: 2.5, diplomacy: 2, culture: 1, legalism: 2, nationalities: 1, faction: "Moderate", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Oppokov = { auctoritas: 2.5, administration: 3, idealogism: 2, military: 2, economic: 2, partyorg: 2, diplomacy: 2, culture: 1, legalism: 4, nationalities: 1, faction: "Leftist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Shliapnikov = { auctoritas: 4, administration: 4, idealogism: 4, military: 2, economic: 3.5, partyorg: 3.5, diplomacy: 3, culture: 1.5, legalism: 1, nationalities: 1, faction: "Leftist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Milyutin = { auctoritas: 2.5, administration: 3, idealogism: 1.5, military: 1, economic: 2, partyorg: 2, diplomacy: 1.5, culture: 1, legalism: 1.5, nationalities: 1, faction: "Moderate", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Teodorovich = { auctoritas: 2.5, administration: 3, idealogism: 3, military: 2, economic: 3, partyorg: 2.5, diplomacy: 1.5, culture: 1, legalism: 2, nationalities: 1, faction: "Moderate", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Glebov = { auctoritas: 2.5, administration: 3, idealogism: 2.5, military: 1, economic: 2.5, partyorg: 3, diplomacy: 1.5, culture: 3, legalism: 2, nationalities: 1, faction: "Moderate", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Stalin = { auctoritas: 4, administration: 4, idealogism: 3, military: 3, economic: 2.5, partyorg: 5, diplomacy: 2.5, culture: 3, legalism: 2, nationalities: 5, faction: "Leninist", sex: "male", ethnicity: "Georgian", special: "no" };
Q.leaders.Chicherin = { auctoritas: 3, administration: 4, idealogism: 3, military: 1, economic: 2, partyorg: 2.5, diplomacy: 5, culture: 2, legalism: 3, nationalities: 3, faction: "Leninist", sex: "male", ethnicity: "Russian", special: "yes" };
Q.leaders.Ioffe = { auctoritas: 2.5, administration: 3, idealogism: 2, military: 1.5, economic: 1.5, partyorg: 2.5, diplomacy: 3, culture: 2, legalism: 2, nationalities: 1.5, faction: "Leftist", sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Dybenko = { auctoritas: 3, administration: 3, idealogism: 1.5, military: 4, economic: 1.5, partyorg: 2, diplomacy: 2, culture: 1, legalism: 3, nationalities: 1.5, faction: "Leftist", sex: "male", ethnicity: "Ukrainian", special: "no" };
Q.leaders.Podvoisky = { auctoritas: 3.5, administration: 4, idealogism: 1.5, military: 4, economic: 1.5, partyorg: 3, diplomacy: 2, culture: 1.5, legalism: 2.5, nationalities: 1.5, faction: "Leftist", sex: "male", ethnicity: "Ukrainian", special: "no" };
Q.leaders.Krupskaya = { auctoritas: 2.5, administration: 3, idealogism: 1.5, military: 1, economic: 1.5, partyorg: 2.5, diplomacy: 2, culture: 4, legalism: 2.5, nationalities: 1, faction: "Leninist", sex: "female", ethnicity: "Russian", special: "no" };
Q.leaders.Pokrovsky = { auctoritas: 3.5, administration: 4, idealogism: 3.5, military: 1.5, economic: 2, partyorg: 2.5, diplomacy: 2, culture: 3, legalism: 2.5, nationalities: 1.5, faction: "Vperedist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Bubnov = { auctoritas: 2.5, administration: 3, idealogism: 1.5, military: 2.5, economic: 2, partyorg: 3, diplomacy: 1.5, culture: 2, legalism: 1.5, nationalities: 1, faction: "Leftist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Lebedev = { auctoritas: 2, administration: 3, idealogism: 1, military: 1, economic: 2, partyorg: 2, diplomacy: 2, culture: 3, legalism: 2.5, nationalities: 1.5, faction: "Vperedist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Bogdanov = { auctoritas: 3, administration: 4, idealogism: 5, military: 2, economic: 3, partyorg: 4, diplomacy: 2, culture: 5, legalism: 2.5, nationalities: 2, faction: "Vperedist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Sokolnikov = { auctoritas: 3, administration: 4, idealogism: 2, military: 2, economic: 5, partyorg: 3, diplomacy: 2, culture: 2, legalism: 2.5, nationalities: 1.5, faction: "Leninist", sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Kollontai = { auctoritas: 3, administration: 3, idealogism: 4, military: 1.5, economic: 2, partyorg: 2.5, diplomacy: 3.5, culture: 4, legalism: 1.5, nationalities: 1.5, faction: "Leftist", sex: "female", ethnicity: "Russian", special: "no" };
Q.leaders.Vinokurov = { auctoritas: 2.5, administration: 3.5, idealogism: 2.5, military: 1.5, economic: 3, partyorg: 3, diplomacy: 2.5, culture: 2, legalism: 3.5, nationalities: 1, faction: "Leninist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.N_Milyutin = { auctoritas: 2, administration: 3, idealogism: 2, military: 1.5, economic: 3, partyorg: 3, diplomacy: 1.5, culture: 2.5, legalism: 1.5, nationalities: 1.5, faction: "Leninist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Dzerzhinsky = { auctoritas: 3.5, administration: 4, idealogism: 3, military: 3, economic: 3, partyorg: 3, diplomacy: 2, culture: 2, legalism: 2.5, nationalities: 2, faction: "Leftist", sex: "male", ethnicity: "Polish", special: "no" };
Q.leaders.Elizarov  = { auctoritas: 2, administration: 4, idealogism: 1.5, military: 1.5, economic: 4, partyorg: 2, diplomacy: 2, culture: 1.5, legalism: 2, nationalities: 1.5, faction: "Leninist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Tomsky  = { auctoritas: 3.5, administration: 4, idealogism: 2.5, military: 1.5, economic: 4, partyorg: 3, diplomacy: 4, culture: 1, legalism: 2, nationalities: 1, faction: "Moderate", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Osinsky  = { auctoritas: 3, administration: 3, idealogism: 4, military: 1, economic: 4, partyorg: 3, diplomacy: 2, culture: 1, legalism: 2.5, nationalities: 1, faction: "Leftist", sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Larin  = { auctoritas: 2, administration: 2.5, idealogism: 2.5, military: 1, economic: 3, partyorg: 2, diplomacy: 1.5, culture: 1.5, legalism: 2, nationalities: 1.5, faction: "Moderate", sex: "male", ethnicity: "Jewish", special: "no" };


// Mensheviks
Q.leaders.Martov = { auctoritas: 5, administration: 4, idealogism: 4, military: 1.5, economic: 3, partyorg: 4, diplomacy: 3, culture: 2, legalism: 3, nationalities: 1.5, sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Sukhanov = { auctoritas: 3.5, administration: 4, idealogism: 3, military: 1.5, economic: 2.5, partyorg: 3.5, diplomacy: 3, culture: 1.5, legalism: 2.5, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Abramovich = { auctoritas: 3.5, administration: 4, idealogism: 2.5, military: 1.5, economic: 3.5, partyorg: 3, diplomacy: 3.5, culture: 1.5, legalism: 2, nationalities: 1.5, sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Avilov = { auctoritas: 2.5, administration: 3.5, idealogism: 2.5, military: 2, economic: 2.5, partyorg: 2.5, diplomacy: 2.5, culture: 1.5, legalism: 2.5, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Bazarov = { auctoritas: 2.5, administration: 3.5, idealogism: 3, military: 1.5, economic: 4, partyorg: 2.5, diplomacy: 2.5, culture: 2.5, legalism: 2.5, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };

// SRs
Q.leaders.Natanson = { auctoritas: 3.5, administration: 4, idealogism: 3, military: 1.5, economic: 3, partyorg: 4, diplomacy: 3, culture: 1.5, legalism: 2, nationalities: 1.5, sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Malitsky = { auctoritas: 3, administration: 3, idealogism: 2, military: 2.5, economic: 3.5, partyorg: 2, diplomacy: 3, culture: 1.5, legalism: 2, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Maslov = { auctoritas: 2, administration: 3, idealogism: 1.5, military: 2, economic: 4, partyorg: 2, diplomacy: 2, culture: 2.5, legalism: 4, nationalities: 2.5, sex: "male", ethnicity: "Russian", special: "no" };

// Left-SRs
Q.leaders.Spiridonova = { auctoritas: 4, administration: 3, idealogism: 4, military: 2.5, economic: 2.5, partyorg: 4, diplomacy: 3, culture: 2, legalism: 3, nationalities: 1.5, sex: "female", ethnicity: "Russian", special: "no" };
Q.leaders.Kamkov = { auctoritas: 3.5, administration: 3, idealogism: 3, military: 1.5, economic: 2, partyorg: 3.5, diplomacy: 2.5, culture: 1.5, legalism: 3, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Malkin = { auctoritas: 2, administration: 2.5, idealogism: 3, military: 2, economic: 2.5, partyorg: 3, diplomacy: 2, culture: 1.5, legalism: 2, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Karelin = { auctoritas: 3, administration: 3.5, idealogism: 3, military: 2, economic: 2.5, partyorg: 3, diplomacy: 2, culture: 1.5, legalism: 3, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Trutovsky = { auctoritas: 2.5, administration: 3.5, idealogism: 2.5, military: 2, economic: 2.5, partyorg: 3, diplomacy: 2, culture: 2, legalism: 3.5, nationalities: 2.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Steinberg = { auctoritas: 2, administration: 3.5, idealogism: 2.5, military: 1.5, economic: 2.5, partyorg: 3, diplomacy: 3, culture: 1.5, legalism: 4, nationalities: 1.5, sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Proshian = { auctoritas: 2.5, administration: 3, idealogism: 2, military: 1.5, economic: 2.5, partyorg: 3, diplomacy: 2.5, culture: 1.5, legalism: 3, nationalities: 2.5, sex: "male", ethnicity: "Armenian", special: "no" };
Q.leaders.Lazimir = { auctoritas: 2, administration: 2.5, idealogism: 1.5, military: 3, economic: 2, partyorg: 2, diplomacy: 1.5, culture: 1, legalism: 1, nationalities: 1, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Blumkin = { auctoritas: 2, administration: 2, idealogism: 2, military: 2.5, economic: 1.5, partyorg: 2.5, diplomacy: 1.5, culture: 1.5, legalism: 1.5, nationalities: 1.5, sex: "male", ethnicity: "Jewish", special: "no" };
Q.leaders.Brilliantov = { auctoritas: 1.5, administration: 2, idealogism: 1.5, military: 1.5, economic: 2.5, partyorg: 2, diplomacy: 2, culture: 1.5, legalism: 1.5, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Algasov = { auctoritas: 3.5, administration: 3.5, idealogism: 2, military: 2.5, economic: 3.5, partyorg: 3, diplomacy: 3, culture: 1.5, legalism: 3, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Mayorov = { auctoritas: 1.5, administration: 2, idealogism: 1.5, military: 1.5, economic: 2, partyorg: 2, diplomacy: 1.5, culture: 1.5, legalism: 2, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Izmailovich = { auctoritas: 2.5, administration: 2, idealogism: 2.5, military: 2, economic: 2, partyorg: 3, diplomacy: 1.5, culture: 1.5, legalism: 2, nationalities: 1.5, sex: "female", ethnicity: "Russian", special: "no" };
Q.leaders.Kolegayev = { auctoritas: 2.5, administration: 2.5, idealogism: 2.5, military: 2, economic: 3, partyorg: 3, diplomacy: 2, culture: 1.5, legalism: 2, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Alexandrov = { auctoritas: 2, administration: 2, idealogism: 1.5, military: 3, economic: 1.5, partyorg: 2.5, diplomacy: 1.5, culture: 1, legalism: 1.5, nationalities: 1, sex: "male", ethnicity: "Russian", special: "no" };

// NSs
Q.leaders.Peshekhonov = { auctoritas: 3, administration: 3, idealogism: 2.5, military: 1.5, economic: 4, partyorg: 3.5, diplomacy: 2.5, culture: 1.5, legalism: 2.5, nationalities: 1.5, sex: "male", ethnicity: "Russian", special: "no" };
Q.leaders.Dzyubinsky = { auctoritas: 3, administration: 3.5, idealogism: 2.5, military: 2.5, economic: 4, partyorg: 4, diplomacy: 2.5, culture: 2.5, legalism: 3, nationalities: 2, sex: "male", ethnicity: "Russian", special: "no" };


Q.sovnarkom_minister_stats =
    (0.25 * (
        (Q.leaders[Q.prime_minister].auctoritas / 5)
        + (Q.leaders[Q.prime_minister].administration / 5)
        + (Q.leaders[Q.prime_minister].idealogism / 10)
        + (Q.leaders[Q.prime_minister].military / 20)
        + (Q.leaders[Q.prime_minister].economic / 20)
        + (Q.leaders[Q.prime_minister].partyorg / 20)
        + (Q.leaders[Q.prime_minister].diplomacy / 10)
        + (Q.leaders[Q.prime_minister].culture / 20)
        + (Q.leaders[Q.prime_minister].legalism / 10)
        + (Q.leaders[Q.prime_minister].nationalities / 20)
    ))
    + (0.125 * (
        Q.leaders[Q.deputy_pm].administration / 5
    ));

Q.foreign_minister_stats =
    (0.25 * (
        (Q.leaders[Q.foreign_minister].auctoritas / 10)
        + (Q.leaders[Q.foreign_minister].administration / 10)
        + (Q.leaders[Q.foreign_minister].idealogism / 20)
        + (Q.leaders[Q.foreign_minister].military / 20)
        + (Q.leaders[Q.foreign_minister].economic / 20)
        + (Q.leaders[Q.foreign_minister].partyorg / 20)
        + (Q.leaders[Q.foreign_minister].diplomacy / 2)
        + (Q.leaders[Q.foreign_minister].culture / 20)
        + (Q.leaders[Q.foreign_minister].legalism / 15)
        + (Q.leaders[Q.foreign_minister].nationalities / 15)
    ));

Q.military_minister_stats =
    (0.25 * (
        (Q.leaders[Q.war_minister].auctoritas / 10)
        + (Q.leaders[Q.war_minister].administration / 10)
        + (Q.leaders[Q.war_minister].idealogism / 20)
        + (Q.leaders[Q.war_minister].military / 2)
        + (Q.leaders[Q.war_minister].economic / 15)
        + (Q.leaders[Q.war_minister].partyorg / 15)
        + (Q.leaders[Q.war_minister].diplomacy / 20)
        + (Q.leaders[Q.war_minister].culture / 20)
        + (Q.leaders[Q.war_minister].legalism / 20)
        + (Q.leaders[Q.war_minister].nationalities / 20)
    ));

Q.enlightenment_minister_stats =
    (0.25 * (
        (Q.leaders[Q.education_minister].auctoritas / 10)
        + (Q.leaders[Q.education_minister].administration / 10)
        + (Q.leaders[Q.education_minister].idealogism / 10)
        + (Q.leaders[Q.education_minister].military / 20)
        + (Q.leaders[Q.education_minister].economic / 20)
        + (Q.leaders[Q.education_minister].partyorg / 15)
        + (Q.leaders[Q.education_minister].diplomacy / 15)
        + (Q.leaders[Q.education_minister].culture / 4)
        + (Q.leaders[Q.education_minister].legalism / 15)
        + (Q.leaders[Q.education_minister].nationalities / 5)
    ));

Q.internal_minister_stats =
    (0.25 * (
        (Q.leaders[Q.interior_minister].auctoritas / 10)
        + (Q.leaders[Q.interior_minister].administration / 5)
        + (Q.leaders[Q.interior_minister].idealogism / 5)
        + (Q.leaders[Q.interior_minister].military / 5)
        + (Q.leaders[Q.interior_minister].economic / 15)
        + (Q.leaders[Q.interior_minister].partyorg / 5)
        + (Q.leaders[Q.interior_minister].diplomacy / 20)
        + (Q.leaders[Q.interior_minister].culture / 20)
        + (Q.leaders[Q.interior_minister].legalism / 10)
        + (Q.leaders[Q.interior_minister].nationalities / 15)
    ));

Q.railways_minister_stats =
    (0.25 * (
        (Q.leaders[Q.transport_minister].auctoritas / 10)
        + (Q.leaders[Q.transport_minister].administration / 5)
        + (Q.leaders[Q.transport_minister].idealogism / 20)
        + (Q.leaders[Q.transport_minister].military / 5)
        + (Q.leaders[Q.transport_minister].economic / 5)
        + (Q.leaders[Q.transport_minister].partyorg / 15)
        + (Q.leaders[Q.transport_minister].diplomacy / 20)
        + (Q.leaders[Q.transport_minister].culture / 20)
        + (Q.leaders[Q.transport_minister].legalism / 20)
        + (Q.leaders[Q.transport_minister].nationalities / 20)
    ));

Q.trade_minister_stats =
    (0.25 * (
        (Q.leaders[Q.trade_minister].auctoritas / 10)
        + (Q.leaders[Q.trade_minister].administration / 10)
        + (Q.leaders[Q.trade_minister].idealogism / 20)
        + (Q.leaders[Q.trade_minister].military / 20)
        + (Q.leaders[Q.trade_minister].economic / 5)
        + (Q.leaders[Q.trade_minister].partyorg / 20)
        + (Q.leaders[Q.trade_minister].diplomacy / 10)
        + (Q.leaders[Q.trade_minister].culture / 15)
        + (Q.leaders[Q.trade_minister].legalism / 15)
        + (Q.leaders[Q.trade_minister].nationalities / 20)
    ));

Q.finance_minister_stats =
    (0.25 * (
        (Q.leaders[Q.finance_minister].auctoritas / 10)
        + (Q.leaders[Q.finance_minister].administration / 10)
        + (Q.leaders[Q.finance_minister].idealogism / 20)
        + (Q.leaders[Q.finance_minister].military / 20)
        + (Q.leaders[Q.finance_minister].economic / 5)
        + (Q.leaders[Q.finance_minister].partyorg / 20)
        + (Q.leaders[Q.finance_minister].diplomacy / 20)
        + (Q.leaders[Q.finance_minister].culture / 20)
        + (Q.leaders[Q.finance_minister].legalism / 20)
        + (Q.leaders[Q.finance_minister].nationalities / 20)
    ));

Q.justice_minister_stats =
    (0.25 * (
        (Q.leaders[Q.justice_minister].auctoritas / 10)
        + (Q.leaders[Q.justice_minister].administration / 10)
        + (Q.leaders[Q.justice_minister].idealogism / 15)
        + (Q.leaders[Q.justice_minister].military / 20)
        + (Q.leaders[Q.justice_minister].economic / 20)
        + (Q.leaders[Q.justice_minister].partyorg / 20)
        + (Q.leaders[Q.justice_minister].diplomacy / 5)
        + (Q.leaders[Q.justice_minister].culture / 10)
        + (Q.leaders[Q.justice_minister].legalism / 5)
        + (Q.leaders[Q.justice_minister].nationalities / 15)
    ));

Q.agriculture_minister_stats =
    (0.25 * (
        (Q.leaders[Q.agriculture_minister].auctoritas / 10)
        + (Q.leaders[Q.agriculture_minister].administration / 5)
        + (Q.leaders[Q.agriculture_minister].idealogism / 20)
        + (Q.leaders[Q.agriculture_minister].military / 15)
        + (Q.leaders[Q.agriculture_minister].economic / 2)
        + (Q.leaders[Q.agriculture_minister].partyorg / 20)
        + (Q.leaders[Q.agriculture_minister].diplomacy / 15)
        + (Q.leaders[Q.agriculture_minister].culture / 15)
        + (Q.leaders[Q.agriculture_minister].legalism / 20)
        + (Q.leaders[Q.agriculture_minister].nationalities / 15)
    ));

Q.foodsupply_minister_stats =
    (0.25 * (
        (Q.leaders[Q.food_minister].auctoritas / 10)
        + (Q.leaders[Q.food_minister].administration / 5)
        + (Q.leaders[Q.food_minister].idealogism / 20)
        + (Q.leaders[Q.food_minister].military / 5)
        + (Q.leaders[Q.food_minister].economic / 2)
        + (Q.leaders[Q.food_minister].partyorg / 10)
        + (Q.leaders[Q.food_minister].diplomacy / 15)
        + (Q.leaders[Q.food_minister].culture / 20)
        + (Q.leaders[Q.food_minister].legalism / 15)
        + (Q.leaders[Q.food_minister].nationalities / 20)
    ));

Q.labor_minister_stats =
    (0.25 * (
        (Q.leaders[Q.labor_minister].auctoritas / 10)
        + (Q.leaders[Q.labor_minister].administration / 5)
        + (Q.leaders[Q.labor_minister].idealogism / 20)
        + (Q.leaders[Q.labor_minister].military / 10)
        + (Q.leaders[Q.labor_minister].economic / 2)
        + (Q.leaders[Q.labor_minister].partyorg / 10)
        + (Q.leaders[Q.labor_minister].diplomacy / 5)
        + (Q.leaders[Q.labor_minister].culture / 20)
        + (Q.leaders[Q.labor_minister].legalism / 15)
        + (Q.leaders[Q.labor_minister].nationalities / 15)
    ));

Q.posts_minister_stats =
    (0.25 * (
        (Q.leaders[Q.posts_minister].auctoritas / 10)
        + (Q.leaders[Q.posts_minister].administration / 5)
        + (Q.leaders[Q.posts_minister].idealogism / 20)
        + (Q.leaders[Q.posts_minister].military / 10)
        + (Q.leaders[Q.posts_minister].economic / 2)
        + (Q.leaders[Q.posts_minister].partyorg / 15)
        + (Q.leaders[Q.posts_minister].diplomacy / 15)
        + (Q.leaders[Q.posts_minister].culture / 20)
        + (Q.leaders[Q.posts_minister].legalism / 20)
        + (Q.leaders[Q.posts_minister].nationalities / 20)
    ));

Q.nationalities_minister_stats =
    (0.25 * (
        (Q.leaders[Q.nationalities_minister].auctoritas / 10)
        + (Q.leaders[Q.nationalities_minister].administration / 5)
        + (Q.leaders[Q.nationalities_minister].idealogism / 15)
        + (Q.leaders[Q.nationalities_minister].military / 20)
        + (Q.leaders[Q.nationalities_minister].economic / 20)
        + (Q.leaders[Q.nationalities_minister].partyorg / 15)
        + (Q.leaders[Q.nationalities_minister].diplomacy / 15)
        + (Q.leaders[Q.nationalities_minister].culture / 5)
        + (Q.leaders[Q.nationalities_minister].legalism / 20)
        + (Q.leaders[Q.nationalities_minister].nationalities / 3)
    ));

Q.welfare_minister_stats =
    (0.25 * (
        (Q.leaders[Q.welfare_minister].auctoritas / 10)
        + (Q.leaders[Q.welfare_minister].administration / 5)
        + (Q.leaders[Q.welfare_minister].idealogism / 15)
        + (Q.leaders[Q.welfare_minister].military / 15)
        + (Q.leaders[Q.welfare_minister].economic / 2)
        + (Q.leaders[Q.welfare_minister].partyorg / 10)
        + (Q.leaders[Q.welfare_minister].diplomacy / 15)
        + (Q.leaders[Q.welfare_minister].culture / 15)
        + (Q.leaders[Q.welfare_minister].legalism / 10)
        + (Q.leaders[Q.welfare_minister].nationalities / 15)
    ));

if (!Q.leaders[Q.vesenkha_minister]) Q.vesenkha_minister = "Vacant";
Q.vesenkha_minister_stats =
    (0.25 * (
        (Q.leaders[Q.vesenkha_minister].auctoritas / 10)
        + (Q.leaders[Q.vesenkha_minister].administration / 5)
        + (Q.leaders[Q.vesenkha_minister].idealogism / 15)
        + (Q.leaders[Q.vesenkha_minister].military / 15)
        + (Q.leaders[Q.vesenkha_minister].economic / 2)
        + (Q.leaders[Q.vesenkha_minister].partyorg / 10)
        + (Q.leaders[Q.vesenkha_minister].diplomacy / 15)
        + (Q.leaders[Q.vesenkha_minister].culture / 15)
        + (Q.leaders[Q.vesenkha_minister].legalism / 10)
        + (Q.leaders[Q.vesenkha_minister].nationalities / 15)
    ));

Q.finalefficacy_sovnarkom      = Q.efficacy_sovnarkom      - Q.sovnarkom_corruption       + Q.sovnarkom_minister_stats;
Q.finalefficacy_foreign        = Q.efficacy_foreign        - Q.foreignaffairs_corruption  + Q.foreign_minister_stats;
Q.finalefficacy_military       = Q.efficacy_military       - Q.military_corruption        + Q.military_minister_stats;
Q.finalefficacy_enlightenment  = Q.efficacy_enlightenment  - Q.enlightenment_corruption   + Q.enlightenment_minister_stats;
Q.finalefficacy_internal       = Q.efficacy_internal       - Q.internal_corruption        + Q.internal_minister_stats;
Q.finalefficacy_railways       = Q.efficacy_railways       - Q.railways_corruption        + Q.railways_minister_stats;
Q.finalefficacy_trade          = Q.efficacy_trade          - Q.trade_corruption           + Q.trade_minister_stats;
Q.finalefficacy_finance        = Q.efficacy_finance        - Q.finance_corruption         + Q.finance_minister_stats;
Q.finalefficacy_justice        = Q.efficacy_justice        - Q.justice_corruption         + Q.justice_minister_stats;
Q.finalefficacy_agriculture    = Q.efficacy_agriculture    - Q.agriculture_corruption     + Q.agriculture_minister_stats;
Q.finalefficacy_foodsupply     = Q.efficacy_foodsupply     - Q.foodsupply_corruption      + Q.foodsupply_minister_stats;
Q.finalefficacy_labor          = Q.efficacy_labor          - Q.labor_corruption           + Q.labor_minister_stats;
Q.finalefficacy_posts          = Q.efficacy_posts          - Q.posts_corruption           + Q.posts_minister_stats;
Q.finalefficacy_nationalities  = Q.efficacy_nationalities  - Q.nationalities_corruption   + Q.nationalities_minister_stats;
Q.finalefficacy_welfare        = Q.efficacy_welfare        - Q.welfare_corruption         + Q.welfare_minister_stats;
Q.finalefficacy_vesenkha       = Q.efficacy_vesenkha       - Q.vesenkha_corruption        + Q.vesenkha_minister_stats;
Q.dreamteam_score = Q.sovnarkom_minister_stats + Q.foreign_minister_stats + Q.military_minister_stats + Q.enlightenment_minister_stats + Q.internal_minister_stats + Q.railways_minister_stats + Q.trade_minister_stats + Q.finance_minister_stats + Q.justice_minister_stats + Q.agriculture_minister_stats + Q.foodsupply_minister_stats + Q.labor_minister_stats + Q.posts_minister_stats + Q.nationalities_minister_stats + Q.welfare_minister_stats;

// ACHIEVEMENTS CHECK

// console.log("===== DREAMTEAM SCORES =====");
// console.log("Sovnarkom:", Q.sovnarkom_minister_stats);
// console.log("Foreign Affairs:", Q.foreign_minister_stats);
// console.log("Military:", Q.military_minister_stats);
// console.log("Enlightenment:", Q.enlightenment_minister_stats);
// console.log("Internal Affairs:", Q.internal_minister_stats);
// console.log("Railways:", Q.railways_minister_stats);
// console.log("Trade:", Q.trade_minister_stats);
// console.log("Finance:", Q.finance_minister_stats);
// console.log("Justice:", Q.justice_minister_stats);
// console.log("Agriculture:", Q.agriculture_minister_stats);
// console.log("Food Supply:", Q.foodsupply_minister_stats);
// console.log("Labor:", Q.labor_minister_stats);
// console.log("Posts & Telegraphs:", Q.posts_minister_stats);
// console.log("Nationalities:", Q.nationalities_minister_stats);
// console.log("Welfare:", Q.welfare_minister_stats);
// console.log("Dreamteam Score:", Q.dreamteam_score);

if (Q.dreamteam_score >= 14 && !window.unlockedAchievements?.includes('golden_age_of_the_peoples_commissars')) {
    this.achieve('golden_age_of_the_peoples_commissars');
    window.unlockAchievement('golden_age_of_the_peoples_commissars');
}

const ministers = [
  Q.prime_minister,
  Q.deputy_pm,
  Q.foreign_minister,
  Q.war_minister,
  Q.education_minister,
  Q.interior_minister,
  Q.transport_minister,
  Q.trade_minister,
  Q.finance_minister,
  Q.labor_minister,
  Q.justice_minister,
  Q.agriculture_minister,
  Q.food_minister,
  Q.posts_minister,
  Q.nationalities_minister,
  Q.welfare_minister,
  Q.property_minister,
  Q.local_minister,
  Q.palaces_minister
].filter(m => m !== "Vacant" && m !== "None");


if (
  ministers.filter(m => Q.leaders[m].sex === "female").length >= Math.ceil(ministers.length / 2) &&
  ministers.filter(m => Q.leaders[m].ethnicity !== "Russian").length >= Math.ceil(ministers.length / 2) &&
  ministers.length >= 14 &&
  ministers.some(m => Q.leaders[m].special === "yes")
) {
	this.achieve('harbringers_progress');
    window.unlockAchievement('harbringers_progress');
}

if (
  Q.lenin_available == 0 &&
  ministers.length >= 14 &&
  ministers.every(m => Q.leaders[m].ethnicity === "Jewish")
) {
    this.achieve('elders_zion');
    window.unlockAchievement('elders_zion');
}



// FACTION POSITIONS

Q.leninist_positions_previous = Q.leninist_positions;
Q.leftcom_positions_previous = Q.leftcom_positions;
Q.moderate_positions_previous = Q.moderate_positions;
Q.vperedist_positions_previous = Q.vperedist_positions;
Q.nonfactional_positions_previous = Q.nonfactional_positions;

Q.leninist_positions = 0;
Q.leftcom_positions = 0;
Q.moderate_positions = 0;
Q.vperedist_positions = 0;
Q.nonfactional_positions = 0;

function countFaction(position) {
    if (!position || position == "Vacant" || position == "None") return;

    var leader = Q.leaders[position];
    if (!leader || !leader.faction) return;

    if (leader.faction == "Leninist") {
        Q.leninist_positions += 1;
    }
    else if (leader.faction == "Leftist") {
        Q.leftcom_positions += 1;
    }
    else if (leader.faction == "Moderate") {
        Q.moderate_positions += 1;
    }
    else if (leader.faction == "Vperedist") {
        Q.vperedist_positions += 1;
    }
    else if (leader.faction == "Non-Factional") {
        Q.nonfactional_positions += 1;
    }
}

countFaction(Q.prime_minister);
countFaction(Q.deputy_pm);
countFaction(Q.foreign_minister);
countFaction(Q.war_minister);
countFaction(Q.education_minister);
countFaction(Q.interior_minister);
countFaction(Q.transport_minister);
countFaction(Q.trade_minister);
countFaction(Q.finance_minister);
countFaction(Q.justice_minister);
countFaction(Q.labor_minister);
countFaction(Q.agriculture_minister);
countFaction(Q.food_minister);
countFaction(Q.posts_minister);
countFaction(Q.nationalities_minister);
countFaction(Q.welfare_minister);
countFaction(Q.property_minister);
countFaction(Q.local_minister);

if (Q.leninist_positions < Q.leninist_positions_previous)
    Q.leninist_dissent += (Q.leninist_positions_previous - Q.leninist_positions) * 2;
if (Q.leninist_positions > Q.leninist_positions_previous)
    Q.leninist_dissent -= (Q.leninist_positions - Q.leninist_positions_previous) * 2;
if (Q.leftcom_positions < Q.leftcom_positions_previous)
    Q.leftcom_dissent += (Q.leftcom_positions_previous - Q.leftcom_positions) * 2;
if (Q.leftcom_positions > Q.leftcom_positions_previous)
    Q.leftcom_dissent -= (Q.leftcom_positions - Q.leftcom_positions_previous) * 2;
if (Q.moderate_positions < Q.moderate_positions_previous)
    Q.moderate_dissent += (Q.moderate_positions_previous - Q.moderate_positions) * 2;
if (Q.moderate_positions > Q.moderate_positions_previous)
    Q.moderate_dissent -= (Q.moderate_positions - Q.moderate_positions_previous) * 2;
if (Q.vperedist_positions < Q.vperedist_positions_previous)
    Q.vperedist_dissent += (Q.vperedist_positions_previous - Q.vperedist_positions) * 2;
if (Q.vperedist_positions > Q.vperedist_positions_previous)
    Q.vperedist_dissent -= (Q.vperedist_positions - Q.vperedist_positions_previous) * 2;
if (Q.nonfactional_positions < Q.nonfactional_positions_previous)
    Q.nonfactional_dissent += (Q.nonfactional_positions_previous - Q.nonfactional_positions) * 2;
if (Q.nonfactional_positions > Q.nonfactional_positions_previous)
    Q.nonfactional_dissent -= (Q.nonfactional_positions - Q.nonfactional_positions_previous) * 2;

if (newWeek) {
Q.leninist_strength += Q.leninist_positions / 10;
Q.leftcom_strength += Q.leftcom_positions / 10;
Q.moderate_strength += Q.moderate_positions / 10;
Q.vperedist_strength += Q.vperedist_positions / 10;
Q.nonfactional_strength += Q.nonfactional_positions / 10;

if (Q.prime_minister == "Lenin") Q.leninist_strength += 2;
if (Q.coalition_government == 1) Q.moderate_strength += 1; 

var faction_positions = [
    ["Leninist", Q.leninist_positions],
    ["Leftist", Q.leftcom_positions],
    ["Moderate", Q.moderate_positions],
    ["Vperedist", Q.vperedist_positions],
    ["Non-Factional", Q.nonfactional_positions]
];
var max_positions = Math.max(
    Q.leninist_positions,
    Q.leftcom_positions,
    Q.moderate_positions,
    Q.vperedist_positions,
    Q.nonfactional_positions
);
for (var i = 0; i < faction_positions.length; i++) {
    if (faction_positions[i][1] == max_positions) {
        if (faction_positions[i][0] == "Leninist") Q.leninist_strength += 1;
        else if (faction_positions[i][0] == "Leftist") Q.leftcom_strength += 1;
        else if (faction_positions[i][0] == "Moderate") Q.moderate_strength += 1;
        else if (faction_positions[i][0] == "Vperedist") Q.vperedist_strength += 1;
        else if (faction_positions[i][0] == "Non-Factional") Q.nonfactional_strength += 1;
        break;
    }
}
}

// console.log("Leninist positions: " + Q.leninist_positions);
// console.log("Leftist positions: " + Q.leftcom_positions);
// console.log("Moderate positions: " + Q.moderate_positions);
// console.log("Vperedist positions: " + Q.vperedist_positions);
// console.log("Non-Factional positions: " + Q.nonfactional_positions);


Q.governing_parties = [];
if (Q.b_in_gov == 1) Q.governing_parties.push("b");
if (Q.sdi_in_gov == 1) Q.governing_parties.push("sdi");
if (Q.m_in_gov == 1) Q.governing_parties.push("m");
if (Q.lsr_in_gov == 1) Q.governing_parties.push("lsr");
if (Q.sr_in_gov == 1) Q.governing_parties.push("sr");
if (Q.ns_in_gov == 1) Q.governing_parties.push("ns");
if (Q.k_in_gov == 1) Q.governing_parties.push("k");

if (Q.prov_gov_legitimacy < 1) Q.prov_gov_legitimacy = 1;
if (Q.prov_gov_legitimacy > 100) Q.prov_gov_legitimacy = 100;
if (Q.soviet_cooperation < 0.01) Q.soviet_cooperation = 0.01;
if (Q.soviet_cooperation > 1) Q.soviet_cooperation = 1;
if (Q.prov_gov_efficacy < 0.01) Q.prov_gov_efficacy = 0.01;
if (Q.prov_gov_efficacy > 1) Q.prov_gov_efficacy = 1;
if (Q.soviet_efficacy < 0.01) Q.soviet_efficacy = 0.01;
if (Q.soviet_efficacy > 1) Q.soviet_efficacy = 1;
if (Q.war_weariness < 0) Q.war_weariness = 0;
if (Q.war_weariness > 99) Q.war_weariness = 99;



// CALCULATING COUNTRY-WIDE STATS

Q.resources = Math.round(Q.resources * 10) /10; 


// industrial production ////////////////////////////////////////
// INDUSTRY SECTION
if (newWeek) { window.industryWeek(Q); }

// SWORD AND SHIELD
if (!Q.game_achievement_sword_and_shield &&
    Q.cheka >= 10 && Q.cheka_strength >= 20 && Q.cheka_militancy >= 1 && Q.cheka_loyalty >= 0.75 &&
    Q.imperial_police == 1 && Q.revolutionary_tribunals == 1 && Q.on_sight == 1 && Q.death_penalty == 1 &&
    Q.concentration_camps == 1 && Q.orphanages == 1) {
    this.achieve('sword_and_shield');
    window.unlockAchievement('sword_and_shield');
}

// GOLD RESERVE
Q.germans_hold_estonia_pskov = (window.mapController('estonia') == 'germany' && window.mapController('pskov') == 'germany') ? 1 : 0;
if (Q.gold_kazan > 0 && window.mapController('kazan') != 'bolsheviks') {
    Q.gold_whites += Q.gold_kazan;
    Q.gold_kazan = 0;
    Q.gold_kazan_lost = 1;
}

// GERMAN ARMY DECLINE
if (newWeek && Q.german_revolution != 1) {
    var gerDiscipline = window.mapGetStat('germany', 'discipline');
    var gerMorale = window.mapGetStat('germany', 'morale');
    if (gerDiscipline > 0.3) { window.mapSetStat('germany', 'discipline', Math.max(0.3, gerDiscipline - 0.7 / 48)); }
    if (gerMorale > 0.5) { window.mapSetStat('germany', 'morale', Math.max(0.5, gerMorale - 0.3 / 48)); }
}
window.industryDerive(Q);
if (newWeek) {
    Q.private_investment_elites = 0.02 * (Q.ind_opened_large_private || 0) + 0.0009 * (Q.ind_opened_medium_private || 0);
    Q.private_investment_middle = 0.0006 * (Q.ind_opened_medium_private || 0) + 0.0001 * (Q.ind_opened_small_private || 0);
    Q.elites_wealth = Math.max(0, Q.elites_wealth - Q.private_investment_elites);
    Q.middle_wealth = Math.max(0, Q.middle_wealth - Q.private_investment_middle);
}
// military production -> supply quality (maybe this should be more sophisticated? nah)
Q.supply_quality = Q.military_production/100;
if (newWeek) {
// agricultural industry effects on food acquisition
if (Q.agricultural_industry_production >= 5) {
	if (Q.food_sold < 0.07 + (Q.agricultural_industry_production - 3)/100 && Q.rural_hunger <= 0) {
		Q.food_sold += 0.002;
	}
} else {
	if (Q.food_sold > 0.07 + (Q.agricultural_industry_production - 1)/100) {
		Q.food_sold -= 0.0005;
	}
}
if (Q.rural_hunger > 0) {
	Q.food_sold -= 0.01;
	Q.peasants_unrest += 1;
}

// civilian production effects on inflation and food_sold /////////
if (Q.civilian_production >= 90) {
	if (Q.monthly_inflation >= 0.5) Q.monthly_inflation -= 0.1;
	if (Q.rural_hunger <= 0 && Q.food_sold <= 0.22) {
		Q.food_sold += 0.002;
	}
}
if (Q.civilian_production >= 80) {
	if (Q.monthly_inflation >= 1) Q.monthly_inflation -= 0.1;
	if (Q.rural_hunger <= 0 && Q.food_sold <= 0.2) {
		Q.food_sold += 0.002;
	}
}
if (Q.civilian_production >= 70) {
	if (Q.monthly_inflation >= 2) Q.monthly_inflation -= 0.1;
	if (Q.rural_hunger <= 0 && Q.food_sold <= 0.15) {
		Q.food_sold += 0.002;
	}
}
if (Q.civilian_production >= 60) {
	if (Q.monthly_inflation >= 3) Q.monthly_inflation -= 0.1;
	if (Q.rural_hunger <= 0 && Q.food_sold <= 0.1) {
		Q.food_sold += 0.001;
	}
}
if (Q.civilian_production >= 50) {
	if (Q.monthly_inflation >= 4.5) Q.monthly_inflation -= 0.1;
	if (Q.rural_hunger <= 0 && Q.food_sold <= 0.08) {
		Q.food_sold += 0.001;
	}
}
if (Q.civilian_production < 40 && Q.monthly_inflation <= 6.5) {
	Q.monthly_inflation += 0.1;
}
// transport capacity can be expanded with transport industry (but degrades under some circumstances)
if (Q.transportation_production < 1) {
	Q.train_capacity *= 0.995;
}
if (Q.transportation_production >= 5) {
	if (Q.train_capacity < 140000) {
		Q.train_capacity *= 1.005;
	} else {
		Q.train_capacity *= 1.001;
	}
}

// industrial changes
Q.industrial_changes = 0;
}


// Specialists
Q.specialists_required = 10 * (Q.industry / 100);
Q.bourgeois_specialist_effectiveness = Math.max(0, 1 - (Q.bourgeois_specialists_unrest/100) * (0.5 + (Q.bourgeois_specialists_strength/100)));
Q.red_specialist_effectiveness = Math.max(0, 1 - (Q.red_specialists_unrest/100) * (0.5 + (Q.red_specialists_strength/100)) * 0.3); 
Q.total_specialists = Q.bourgeois_specialists + Q.red_specialists;
Q.specialist_availability = Math.min(1, Q.total_specialists / Q.specialists_required);
Q.specialist_quality = (Q.bourgeois_specialists*Q.bourgeois_specialist_effectiveness + Q.red_specialists*Q.red_specialist_effectiveness) / Math.max(0.01, Q.total_specialists);
Q.specialist_capacity = Q.specialist_availability * Q.specialist_quality * 100; 


// Transportation
Q.train_capacity = Math.round(Q.train_capacity);
Q.civilian_rail_throughput = Q.train_capacity * Q.civilian_trains / 100;
Q.effective_rail_throughput = Q.civilian_rail_throughput * (1 + (Q.finalefficacy_railways - 0.5)) * (Q.specialist_capacity/100);
Q.civilian_transport = Math.min(100, Q.effective_rail_throughput / 1000);  
if (Q.vikzhel_strike == 1) { Q.civilian_transport *= 0.5; }
if (Q.vikzhel_strike != 1) { Q.ag_transport = Q.civilian_transport; }


// Industrial Output
Q.industry_labor = Math.max(0, 100 - Q.unemployed * 2);
Q.industry_stability = Math.max(0, 100 - Q.instability);
Q.industry_realization = 0.35 + 0.30*(Q.industry_labor/100) + 0.20*(Q.civilian_transport/100) + 0.15*(Q.industry_stability/100);
Q.industry_gdp = (0.85 * Q.industry + 0.15 * Q.extraction) * Q.industry_realization * (Q.specialist_capacity/100); 
Q.factory_utilization = Q.industry_realization * (Q.specialist_capacity/100) * 100;
Q.industrial_output = Q.industry_gdp;

// AGRICULTURE
if (newWeek) {

	// share of each land type (0-1); the allotments are percentages of all farmland
	var land_types = ["state", "collective", "peasant", "cooperative", "commune", "cossack", "gentry", "church"];
	var land_total = 0;
	for (var t of land_types) { land_total += Math.max(0, Q[t + "_land"]); }
	var share = {};
	for (var t of land_types) { share[t] = land_total > 0 ? Math.max(0, Q[t + "_land"]) / land_total : 0; }

	// weighted average of a per-land-type table: how well a policy "reaches" the farmland
	var reach = function(table) {
		var total = 0;
		for (var t of land_types) { total += share[t] * (table[t] || 0); }
		return total;
	};

	// ---- Inherent productivity growth per week, per 100% of land of each type ----
	// Cooperatives and private farms modernised fastest before the war; communes (repartitions,
	// strip fields) and church lands (leased out, little investment) the slowest. Gentry estates
	// had the best yields and capital but little room left to improve. State and collective
	// farms are held back unless funded (see state_farm_funding below).
	var base_growth = {
		state: 0.020, collective: 0.025, peasant: 0.045, cooperative: 0.075,
		commune: 0.020, cossack: 0.035, gentry: 0.050, church: 0.010
	};

	// ---- How much each policy reaches each land type (1 = average) ----
	var extension_reach = {
		state: 0.8, collective: 0.8, peasant: 1.2, cooperative: 1.5,
		commune: 0.6, cossack: 0.9, gentry: 0.5, church: 0.3
	};
	var improvement_reach = {
		state: 1.2, collective: 1.0, peasant: 0.9, cooperative: 1.1,
		commune: 0.4, cossack: 0.8, gentry: 1.2, church: 0.4
	};
	var research_reach = {
		state: 1.3, collective: 0.9, peasant: 0.8, cooperative: 1.0,
		commune: 0.5, cossack: 0.7, gentry: 1.2, church: 0.4
	};
	// share of subsidy money that is actually spent on the farm (rest is lost or pocketed)
	var subsidy_efficiency = {
		state: 0, collective: 0, peasant: 0.70, cooperative: 0.60,
		commune: 0.40, cossack: 0.65, gentry: 0.60, church: 0.30
	};
	// how easily each land type can borrow (communes have no collateral; cooperatives use credits)
	var loan_access = {
		state: 0, collective: 0, peasant: 1.0, cooperative: 0,
		commune: 0.5, cossack: 0.8, gentry: 1.0, church: 0.2
	};

	// Unrest and disorder slow everything down; very productive farms improve more slowly.
	var stability = 0.5 + 0.5 * Math.min(1, Math.max(0, Q.ag_stability) / 100);
	var headroom = Math.max(0.2, 1 - Math.max(0, Q.ag_productivity - 100) / 300);

	// ---- Purchasing power of the farming population ----
	// AG_MONEY_SCALE converts it into points of capital/inputs per week. Tune this one number:
	// at the default, the starting population can afford about half of the goods on the market,
	// so subsidies and loans matter. Raise it and peasants can buy everything available.
	var AG_MONEY_SCALE = 0.67;
	var base_money = (Q.peasants * Q.peasants_wealth + Q.kulaks * Q.kulaks_wealth) / 10000;
	var subsidy_money = (Q.agriculture_subsidies / 20) * reach(subsidy_efficiency);
	var loan_money = (Q.agriculture_loans / 5) * reach(loan_access);
	var credit_money = (Q.cooperative_credits / 5) * share.cooperative * 1.2;
	var ag_money = Math.max(0, base_money + subsidy_money + loan_money + credit_money) * AG_MONEY_SCALE;

	// ---- Capital and inputs: bought with that money, limited by goods on the market ----
	// Peasants buy at a market price. Price rises when they want more than the market supplies
	// (scarcity, or lots of money chasing few goods) and falls when goods are plentiful.
	// Inflation raises it directly. Money buys money / price, limited by the goods available.
	var capital_money = ag_money * 0.4;
	var inputs_money = ag_money * 0.6;
	var ind_supply = window.industrySupplyToAg(Q);
	var ag_inflation = 1 + Math.max(0, Q.monthly_inflation) / 100;
	Q.ag_capital_price = ind_supply.capital_price * ag_inflation;
	Q.ag_inputs_price = ind_supply.inputs_price * ag_inflation;
	var capital_bought = Math.min(ind_supply.capital, capital_money / Q.ag_capital_price);
	var inputs_bought = Math.min(ind_supply.inputs, inputs_money / Q.ag_inputs_price);
	window.industryAgSpend(Q, inputs_money, capital_money);

	Q.ag_capital -= Q.ag_capital * 0.0005;    // wear and tear
	Q.ag_inputs -= Q.ag_inputs * 0.0008;     // used up each season
	Q.ag_capital += capital_bought;
	Q.ag_inputs += inputs_bought;

	// Direct effects of the other programmes
	var extension = Q.extension_services * reach(extension_reach);
	var improvement = Q.land_improvement * reach(improvement_reach);
	var research = Q.agriculture_research * reach(research_reach);

	Q.ag_inputs += extension * 0.010 * stability;
	Q.ag_land += extension * 0.0005 + improvement * 0.004;
	Q.ag_capital += research * 0.004;
	Q.ag_inputs += research * 0.006;

	// State farms: funding is a net gain for state land only, with diminishing returns
	var state_farm = Math.pow(Math.max(0, Q.state_farm_funding), 0.7) * share.state;
	Q.ag_capital += state_farm * 0.02;

	// ---- Productivity ----
	var productivity_gain = 0;
	for (var t of land_types) { productivity_gain += share[t] * base_growth[t]; }
	productivity_gain += extension * 0.015 + improvement * 0.012 + research * 0.020;
	productivity_gain += state_farm * 0.10;
	Q.ag_productivity += productivity_gain * stability * headroom;

	// ---- Cooperative credits slowly convert peasant farms into cooperatives ----
	var converted = Q.peasant_land * 0.0004 * Q.cooperative_credits;
	Q.peasant_land -= converted;
	Q.cooperative_land += converted;
	var converted = Q.peasant_land * 0.00002 * Q.state_farm_funding;
	Q.peasant_land -= converted;
	Q.collective_land += converted;


	// ---- Peasant and kulak unrest ----
	// Each programme lowers unrest in proportion to its level (0 = no effect) and to how much
	// of the farmland it reaches. At the starting land mix, +0.1 subsidies is about -0.1 unrest
	// for peasants and -0.2 for kulaks. Relief fades as unrest approaches 0.
	var peasant_relief = 0, kulak_relief = 0, r;
	// state farm funding: only peasants on state farms, in proportion to state land
	r = Q.state_farm_funding * share.state * 1.0;
	peasant_relief += r;
	// subsidies: the biggest effect; kulaks feel twice as much
	r = Q.agriculture_subsidies * reach(subsidy_efficiency) * 1.8;
	peasant_relief += r; kulak_relief += r * 2.0;
	// loans and cooperative credits: kulaks benefit more
	r = Q.agriculture_loans * reach(loan_access) * 0.8;
	peasant_relief += r; kulak_relief += r * 1.6;
	r = Q.cooperative_credits * share.cooperative * 6;
	peasant_relief += r; kulak_relief += r * 1.6;
	// extension and land improvement: peasants benefit more
	r = Q.extension_services * reach(extension_reach) * 0.5;
	peasant_relief += r; kulak_relief += r * 0.6;
	r = Q.land_improvement * reach(improvement_reach) * 0.4;
	peasant_relief += r; kulak_relief += r * 0.6;
	// research: both about the same
	r = Q.agriculture_research * reach(research_reach) * 0.3;
	peasant_relief += r; kulak_relief += r;

	Q.peasants_unrest -= peasant_relief * Math.min(1, Math.max(0, Q.peasants_unrest) / 50);
	Q.kulaks_unrest -= kulak_relief * Math.min(1, Math.max(0, Q.kulaks_unrest) / 50);
	Q.peasants_unrest = Math.min(100, Math.max(0, Q.peasants_unrest));
	Q.kulaks_unrest = Math.min(100, Math.max(0, Q.kulaks_unrest));

	// ---- Peasant and kulak wealth ----
	// Gains: legal trade (food_sold), black market sales when cities are hungry (kulaks gain
	// the most), subsidies. Losses: inflation (kulaks hold more real assets), rural hunger.
	var black_food = (Q.hunger / 100) * Math.min(2, 0.25 + Q.black_market / 100);
	var subsidy_cash = Q.agriculture_subsidies * reach(subsidy_efficiency);
	var rural_hunger_loss = Math.min(0.03, Math.max(0, Q.rural_hunger) / 100 * 0.05);

	Q.peasants_wealth += Q.food_sold * 0.55 + black_food * 0.15 + subsidy_cash * 0.04
		- Q.peasants_wealth * (Q.monthly_inflation / 100) * 0.15
		- Q.peasants_wealth * rural_hunger_loss;
	Q.kulaks_wealth += Q.food_sold * 0.20 + black_food * 0.30 + subsidy_cash * 0.03
		- Q.kulaks_wealth * (Q.monthly_inflation / 100) * 0.08
		- Q.kulaks_wealth * rural_hunger_loss;
	Q.peasants_wealth = Math.min(100, Math.max(1, Q.peasants_wealth));
	Q.kulaks_wealth = Math.min(100, Math.max(1, Q.kulaks_wealth));

	Q.ag_productivity_gain = productivity_gain * stability * headroom;
}


Q.ag_labor = (Q.peasants * Q.ag_labor_participation / 100) / 75 * 100;
Q.ag_labor = Math.max(0, Q.ag_labor);
Q.ag_inputs = Math.max(0, Q.ag_inputs); 
Q.ag_land = Math.max(0, Q.ag_land);
Q.ag_capital = Math.max(0, Q.ag_capital);
Q.ag_productivity = Math.max(0, Q.ag_productivity);
Q.ag_stability = Math.max(0, 100 - Q.instability + Q.ag_stability_modifier);

Q.ag_capacity = (Q.ag_land/100)**0.40 * (Q.ag_labor/100)**0.25 * (Q.ag_capital/100)**0.20
              * (Q.ag_inputs/100)**0.15 * (Q.ag_productivity/100) + (Q.finalefficacy_agriculture/25);
Q.ag_output = Q.ag_capacity * (0.50 + 0.20*Q.ag_weather/100 + 0.20*Q.ag_transport/100 + 0.10*Q.ag_stability/100);
Q.ag_gdp = Q.ag_output * 100;

// DEBUG: agricultural variables behind ag_output (prints once per week)
if (newWeek) {
	var r3 = function(v) { return Math.round(v * 1000) / 1000; };
	console.log("AG inputs to output:", {
		land: r3(Q.ag_land), labor: r3(Q.ag_labor), capital: r3(Q.ag_capital),
		inputs: r3(Q.ag_inputs), productivity: r3(Q.ag_productivity),
		weather: r3(Q.ag_weather), transport: r3(Q.ag_transport), stability: r3(Q.ag_stability),
		capacity: r3(Q.ag_capacity), output: r3(Q.ag_output), gdp: r3(Q.ag_gdp)
	});
	console.log("AG weekly flows:", {
		productivity_gain: r3(Q.ag_productivity_gain), ag_money: r3(ag_money),
		capital_price: r3(Q.ag_capital_price), capital_supply: r3(ind_supply.capital), capital_bought: r3(capital_bought),
		inputs_price: r3(Q.ag_inputs_price), inputs_supply: r3(ind_supply.inputs), inputs_bought: r3(inputs_bought),
		ag_industry_production: r3(Q.agricultural_industry_production), capital_production: r3(Q.capital_production)
	});
	console.log("AG people:", {
		peasants_wealth: r3(Q.peasants_wealth), kulaks_wealth: r3(Q.kulaks_wealth),
		peasants_unrest: r3(Q.peasants_unrest), kulaks_unrest: r3(Q.kulaks_unrest),
		food_sold: r3(Q.food_sold), land_reform_progress: Q.land_reform_progress, instability: r3(Q.instability)
	});
}

if (newWeek) { Q.food_sold += ((35 - Q.peasants_unrest)/50000) + ((35 - Q.kulaks_unrest)/40000); }

if (newWeek) {
if (Q.land_reform_progress < 10) {
	Q.land_reform_progress += 0.5;
	Q.ag_land -= 1; 
	Q.ag_productivity -= 0.5; 
	Q.instability += 0.25;
	Q.food_sold *= 0.99;

	Q.peasant_land += (Q.gentry_land * 0.1); Q.gentry_land *= 0.9;
	Q.peasant_land += (Q.cossack_land * 0.1); Q.cossack_land *= 0.9;
	Q.state_land += (Q.church_land * 0.1); Q.church_land *= 0.9; 
	Q.state_land += (Q.gentry_land * 0.1); Q.gentry_land *= 0.9;

	Q.peasant_land += (Q.state_land * 0.1); Q.state_land *= 0.9;
	Q.peasant_land += (Q.commune_land * 0.1); Q.commune_land *= 0.9;

	Q.cooperative_land += (Q.peasant_land * 0.001); Q.peasant_land *= 0.999;

	if (Q.land_reform_progress >= 10) { 
		Q.state_land += Q.church_land; Q.church_land = 0; 
		Q.state_land += Q.gentry_land; Q.gentry_land = 0; 
	}
} else {
	// Cultivated land recovers after the reform
	if (Q.ag_land < 95) { Q.ag_land += Math.min(0.25, 95 - Q.ag_land); }

	// Prosperous peasants slowly clear new land. Instability, unrest and rural hunger hinder it,
	// and it tapers off as cultivated land approaches its ceiling (140).
	var clearing_stability = Math.min(1, Math.max(0, 1 - Q.instability / 100));
	var clearing_calm = Math.min(1, Math.max(0, 1 - Q.peasants_unrest / 200));
	var clearing_means = (Q.peasants_wealth / 15) * (0.8 + 0.2 * (Q.kulaks_wealth / 5));
	var clearing_room = Math.max(0, 1 - Q.ag_land / 140);
	var clearing_hunger = Q.rural_hunger > 0 ? 0.5 : 1;
	Q.ag_land += 0.012 * clearing_means * clearing_stability * clearing_calm * clearing_room * clearing_hunger;
}
}

// Trade
Q.trade_marketization = Math.max(0, 100 - Q.industries_nationalized - Q.industries_syndicalized);
Q.trade_stability = Math.max(0, 100 - Q.instability);

Q.trade_capacity = ((Q.ag_gdp + Q.industry_gdp) / 200) * (1 + (Q.finalefficacy_trade - 0.5));
Q.trade_realization = 0.30 + 0.30*(Q.trade_marketization/100) + 0.20*(Q.civilian_transport/100) + 0.20*(Q.trade_stability/100)
                     - Math.min(0.2, Math.max(0, Q.black_market - 20) / 400);
Q.trade_gdp = Q.trade_capacity * 100 * Q.trade_realization * (0.5 + 0.5*(Q.specialist_capacity/100));


// Government
Q.government_stability = Math.max(0, 100 - Q.instability);
Q.government_capacity = (Q.government_functions / Q.government_functions_baseline) * (1 + (Q.finalefficacy_sovnarkom - 0.5));
Q.government_realization = 0.40 + 0.30*(Q.government_stability/100) + 0.30*(Q.democraticity/50);
Q.government_gdp = Q.government_capacity * 100 * Q.government_realization * (0.5 + 0.5*(Q.specialist_capacity/100));


// GDP
Q.gdp_index =
    (Q.ag_gdp * 0.45) +
    (Q.industry_gdp * 0.40) +
    (Q.trade_gdp * 0.10) +
    (Q.government_gdp * 0.05);

Q.gdp_index = Math.round(Q.gdp_index * 10) / 10;

console.log("ag_gdp: ", Q.ag_gdp);
console.log("industry_gdp: ", Q.industry_gdp);
console.log("trade_gdp: ", Q.trade_gdp);
console.log("government_gdp: ", Q.government_gdp);
console.log("gdp_index: ", Q.gdp_index);
console.log("bagmen_strength: ", Q.bagmen_strength);




// small weekly wobble that averages out to nothing, so the charts never flat-line
var wobble = function(name, size) {
    var old = Q['noise_' + name] || 0;
    Q['noise_' + name] = 0.5 * old + (Math.random() * 2 - 1) * size;
    return Q['noise_' + name] - old;
};
if (newWeek) {
    Q.monthly_inflation = Math.round((Q.monthly_inflation + wobble('inflation', 0.3)) * 100) / 100;
    Q.unemployed += wobble('unemployed', 0.2);
    for (var c of ['workers', 'soldiers']) {
        for (var party of Q.parties) {
            if (party != "none" && Q[c + '_' + party] > 2) Q[c + '_' + party] += wobble(c + '_' + party, 0.6);
        }
    }
}

// inflation
Q.inflation = Math.pow(1+0.01*Q.monthly_inflation, 12);
Q.inflation = Math.round(1000*(Q.inflation - 1))/10;

if (newWeek) {
if (Q.monthly_inflation <= 10) {
	Q.workers_unrest -= Q.monthly_inflation / 10; 
	Q.underclass_unrest -= Q.monthly_inflation / 10; 
	Q.food_sold *= (1 + (Q.monthly_inflation / 200));
}
if (Q.monthly_inflation >= 20) {
	Q.workers_unrest += Q.monthly_inflation / 10; 
	Q.underclass_unrest += Q.monthly_inflation / 10; 
	Q.food_sold *= (1 - (Q.monthly_inflation / 2000));
}

if (Q.unemployed >= 8) {
	Q.workers_unrest += Q.unemployed / 20; 
	Q.underclass_unrest += Q.unemployed / 20; 
}
}

// WELFARE
var welfare_programs = {
    poor_relief: { support: { underclass: 0.3, workers: 0.1, intelligentsia: 0.05 }, relief: { underclass: 0.8, workers: 0.4, peasants: 0.05 },
        instability: 0.02, crime: 0.3, disillusionment: 0.05,
        need: function() { return Math.max(0.25, Math.min(2, Q.hunger / 20)); } },
    worker_insurance: { support: { workers: 0.2 }, relief: { workers: 0.5 },
        instability: 0.02, disillusionment: 0.025 },
    unemployment: { support: { underclass: 0.4, workers: 0.1 }, relief: { underclass: 0.6, workers: 0.3 },
        instability: 0.03, jobs: 0.01, disillusionment: 0.05,
        need: function() { return Math.min(2, Q.unemployed / 10); } },
    invalids: { support: { soldiers: 0.4, underclass: 0.1, peasants: 0.05, kulaks: 0.01 }, relief: { soldiers: 0.5 },
        instability: 0.01, disillusionment: 0.025 },
    elderly: { support: { workers: 0.1, middle: 0.1, peasants: 0.1, kulaks: 0.1, elites: 0.01 }, relief: { middle: 0.3, workers: 0.2, peasants: 0.2, underclass: 0.2, kulaks: 0.05, elites: 0.05 },
        instability: 0.01, democraticity: 0.01, jobs: 0.02, disillusionment: 0.01 },
    maternity: { support: { workers: 0.2, middle: 0.1, intelligentsia: 0.1 }, relief: { workers: 0.1, middle: 0.1, intelligentsia: 0.1 },
        democraticity: 0.02, disillusionment: 0.01 },
    widows: { support: { soldiers: 0.2, underclass: 0.2, peasants: 0.15, kulaks: 0.05 }, relief: { soldiers: 0.3, underclass: 0.3, peasants: 0.1, kulaks: 0.05 },
        instability: 0.01, disillusionment: 0.025 },
    nurseries: { support: { workers: 0.2, intelligentsia: 0.2, middle: 0.1 }, relief: { workers: 0.1, intelligentsia: 0.1, middle: 0.1 },
        democraticity: 0.02, jobs: 0.03, disillusionment: 0.01 }
};

if (newWeek) {
    var welfare_reach = Math.max(0.2, Math.min(1.5, Q.finalefficacy_welfare));
    for (var program in welfare_programs) {
        var effects = welfare_programs[program];
        var level = (Q[program + '_funding'] || 0) * welfare_reach;
        if (effects.need) level *= effects.need();
        if (level <= 0) continue;
        for (var c in effects.support) {
            Q[c + '_b'] += effects.support[c] * level * Math.max(0, 1 - Q[c + '_b'] / 100);
        }
        for (var c in effects.relief) {
            Q[c + '_unrest'] -= effects.relief[c] * level * Math.min(1, Math.max(0, Q[c + '_unrest']) / 50);
        }
        if (effects.instability) Q.instability = Math.max(0, Q.instability - effects.instability * level);
        if (effects.democraticity) Q.democraticity = Math.min(100, Q.democraticity + effects.democraticity * level);
        if (effects.jobs) Q.unemployed -= effects.jobs * level;
        if (effects.crime) Q.crime = Math.max(0, Q.crime - effects.crime * level);
        if (effects.disillusionment) Q.disillusionment = Math.max(0, Q.disillusionment - effects.disillusionment * level);
    }
    Q.democraticity = Math.round(100 * Q.democraticity) / 100;
}

if (Q.unemployed <= 1) { Q.unemployed = 1; }
if (Q.unemployed > 40) { Q.unemployed = 40; }
Q.unemployed = Math.round(100*Q.unemployed)/100;



// Food Production
Q.food_production = 132000 * Q.ag_output;
Q.food_sold = Math.max(0.01, Math.min(1, Q.food_sold));

Q.rural_population = 145000000 * ((Q.peasants + Q.kulaks) / 100);
Q.urban_population = 145000000 * ((100 - (Q.peasants + Q.kulaks + Q.soldiers)) / 100);
Q.soldiers_population = 145000000 * (Q.soldiers / 100);

Q.food_demand_urban = Q.urban_population * 500 / 1000000;
Q.food_demand_rural = Q.rural_population * 500 / 1000000;
Q.food_demand_military = Q.soldiers_population * 700 / 1000000;

// Urban food supply before stockpile
Q.food_supply_urban = Q.food_production * (Q.food_sold + (Q.bagmen_strength / 400) + Math.max(0, Q.black_market - 25) / 1000);

// Transportation limits urban supply
Q.food_transport_capacity = Math.max(0, (Q.effective_rail_throughput * 0.15) - Math.min(0.5, (Q.bagmen_strength / 500)));
if (Q.vikzhel_strike == 1) { Q.food_transport_capacity *= 0.9; }
if (Q.food_supply_urban > Q.food_transport_capacity) { Q.food_supply_urban = Q.food_transport_capacity; }

// produce trade abroad, limited by the blockade
if (newWeek || Q.produce_customs === undefined) {
    var produce_enforcement = Math.min(1.3, Math.max(0.5, 1.3 - 0.6 * (Q.finalefficacy_trade || 0.5)));
    var produce_evasion = function(rate) {
        var r = Math.pow(Math.max(0, rate), 1.5);
        return Math.min(0.8, 0.75 * r / (r + 0.4) * produce_enforcement);
    };
    var trade_access = Q.ind_access === undefined ? 0.35 : Q.ind_access;
    var rural_surplus = Math.max(0, Q.food_production * (1 - Q.food_sold) * (1 - Q.food_requisitioned) - Q.food_demand_rural);
    Q.produce_exports = Math.min(rural_surplus, Q.food_production * 0.06 * trade_access) * Math.max(0, 1 - 1.5 * Q.tariff_exp_produce);
    Q.produce_imports = Q.food_demand_urban * Math.min(0.03, Math.max(0, Q.hunger || 0) / 300) * trade_access * Math.max(0, 1 - 1.2 * Q.tariff_imp_produce);
    Q.produce_customs = (Q.produce_exports * Q.tariff_exp_produce * (1 - produce_evasion(Q.tariff_exp_produce))
        + Q.produce_imports * Q.tariff_imp_produce * (1 - produce_evasion(Q.tariff_imp_produce))) / 5000;
    Q.produce_smuggled = (Q.produce_exports * Q.tariff_exp_produce * produce_evasion(Q.tariff_exp_produce)
        + Q.produce_imports * Q.tariff_imp_produce * produce_evasion(Q.tariff_imp_produce)) / 5000;
    Q.produce_customs = Math.round(Q.produce_customs * 1000) / 1000;
}
Q.food_supply_urban += Q.produce_imports || 0;
Q.customs = Math.round((Q.customs + (Q.produce_customs || 0)) * 1000) / 1000;
Q.ind_customs_produce = Q.produce_customs || 0;

// Calculate surplus before stockpile release
Q.food_surplus = Math.max(0, Q.food_supply_urban - Q.food_demand_urban);

Q.urban_stockpile = Q.urban_stockpile || 1500;
if (newWeek) { Q.urban_stockpile += Q.food_surplus; }

// Release stockpile to cover shortage
if (newWeek || Q.urban_stockpile_release === undefined) {
    Q.urban_stockpile_release = Math.min(
        Q.urban_stockpile * Q.stockpile_release_multiplier,
        Math.max(0, Q.food_demand_urban - Q.food_supply_urban)
    );
    if (newWeek) { Q.urban_stockpile -= Q.urban_stockpile_release; }
}
Q.food_supply_urban += Q.urban_stockpile_release;

// Hunger
Q.hunger = 100 * (
    Q.food_demand_urban - Q.food_supply_urban
) / Q.food_demand_urban;

if (newWeek) { wobble('hunger', 0.7); }
if (Q.hunger > 0.5) { Q.hunger += Q.noise_hunger || 0; }

if (Q.hunger < 0) {
    Q.hunger = 0;
}

// Display values
Q.food_demand_urban = Math.round(Q.food_demand_urban);
Q.food_supply_urban = Math.round(Q.food_supply_urban);
Q.hunger = Math.round(Q.hunger);
Q.urban_stockpile = Math.round(Q.urban_stockpile);

// rural hunger
Q.food_supply_rural = Q.food_production*(1 - Q.food_sold)*(1 - Q.food_requisitioned);
Q.rural_hunger = 100*(Q.food_demand_rural - Q.food_supply_rural)/Q.food_demand_rural;
if (Q.rural_hunger < 0) {
    Q.rural_hunger = 0;
}

// soldier hunger
Q.food_supply_soldier = Q.food_production*Q.food_requisitioned;
Q.food_transport_capacity_soldier = Q.train_capacity*Q.military_trains*0.15/100;
if (Q.food_supply_soldier > Q.food_transport_capacity_soldier) {
    Q.food_supply_soldier = Q.food_transport_capacity_soldier;
}
Q.soldier_hunger = 100*(Q.food_demand_military - Q.food_supply_soldier)/Q.food_demand_military;
if (Q.soldier_hunger < 0) {
    Q.soldier_hunger = 0;
}

console.log("food_production: ", Q.food_production);
console.log("food_demand_urban: ", Q.food_demand_urban);
console.log("food_supply_urban: ", Q.food_supply_urban);
console.log("food_transport_capacity: ", Q.food_transport_capacity);
console.log("urban_stockpile_release: ", Q.urban_stockpile_release);
console.log("hunger: ", Q.hunger);
console.log("food_sold: ", Q.food_sold);
console.log("urban_stockpile: ", Q.urban_stockpile);
console.log("stockpile_release_multiplier: ", Q.stockpile_release_multiplier);
console.log("food_surplus: ", Q.food_surplus);



if (newWeek) {
if (Q.hunger > 10) {
	Q.disillusionment += (Q.hunger >= 50 ? 0.4 :
						  Q.hunger >= 40 ? 0.2 :
						  Q.hunger >= 30 ? 0.1 :
						  Q.hunger >= 20 ? 0.05 :
						  Q.hunger > 10 ? 0.025 : 0)
						  * (1 - Q.democraticity / 200);				  
	} else {
		Q.disillusionment -= 1 + (Q.democraticity / 400);
}

if (Q.war_weariness >= 30) {
	Q.disillusionment += (Q.war_weariness >= 60 ? 0.2 :
						  Q.war_weariness >= 40 ? 0.1 :
						  Q.war_weariness >= 30 ? 0.05 : 0)
						  * (1 - Q.democraticity / 200);				  
	} else {
		Q.disillusionment -= 0.25 + (Q.democraticity / 400);
}

if (Q.monthly_inflation > 5) {
	Q.disillusionment += (Q.monthly_inflation >= 15 ? 0.3 :
						  Q.monthly_inflation >= 12.5 ? 0.2 :
						  Q.monthly_inflation >= 10 ? 0.15 :
						  Q.monthly_inflation >= 7.5 ? 0.1 :
						  Q.monthly_inflation > 5 ? 0.05 : 0)
						  * (1 - Q.democraticity / 200);				  
	} else {
		Q.disillusionment -= 0.5 + (Q.democraticity / 400);
}

if (Q.crime > 20) {
	Q.disillusionment += (Q.crime >= 60 ? 0.15 :
						  Q.crime >= 50 ? 0.1 :
						  Q.crime >= 40 ? 0.05 :
						  Q.crime >= 30 ? 0.025 :
						  Q.crime > 20 ? 0.0125 : 0)
						  * (1 - Q.democraticity / 200);				  
	} else {
		Q.disillusionment -= 0.5 + (Q.democraticity / 400);
}
}
if (Q.disillusionment < 0) Q.disillusionment = 0;

// Bagmen
if (newWeek) {
Q.bagmen_strength += (Q.hunger / 300) + (Q.instability / 200) + ((0.15 - Q.food_sold)*5) + ((1 - Q.discipline)/5) - (Q.food_price) + (0.75 - Q.efficacy_railways); 
}



if (newWeek) {
for (var c of Q.classes) {
    var unrest = Q[c + "_unrest"];
    for (var party of Q.parties) {
		if (party == "none") {
            Q[c + "_none"] += (Q.disillusionment/1000) * (1 - Q.democraticity / 200);
            continue;
        }
        if (Q.governing_parties.includes(party)) {
            if (unrest < 50) {
                Q[c + "_" + party] += (50 - unrest) / 30
                    * Q.base_attractiveness[c][party]
                    * Math.max(1, Q[party + "_strength"]) / 50
                    * (1 - Q.instability / 200)
					/ (1 + (Q.disillusionment / 100))
					* 0.01;
} else {
                Q[c + "_" + party] += (50 - unrest) / 10
                    * Q.base_attractiveness[c][party]
                    * 50 / Math.max(1, Q[party + "_strength"])
                    * (1 + Q.instability / 200)
					* (1 + (Q.disillusionment / 100))
					* 0.1;
}
        } else {
            if (unrest > 50) {
                Q[c + "_" + party] += (unrest - 50) / 10
                    * Q.base_attractiveness[c][party]
                    * Math.max(1, Q[party + "_strength"]) / 50
                    * (1 - Q.instability / 200)
					* (1 + (Q.disillusionment / 100))
					* 0.1;
            } else {
                Q[c + "_" + party] += (unrest - 50) / 30
                    * Q.base_attractiveness[c][party]
                    * 50 / Math.max(1, Q[party + "_strength"])
                    * (1 + Q.instability / 200)
					/ (1 + (Q.disillusionment / 100))
					* 0.01;
            }
        }
    }
}
}

Q.general_unrest = ((Q.elites_unrest * Q.elites) + (Q.middle_unrest * Q.middle) + (Q.clergy_unrest * Q.clergy) + (Q.workers_unrest * Q.workers) + (Q.peasants_unrest * Q.peasants) + (Q.kulaks_unrest * Q.kulaks) + (Q.intelligentsia_unrest * Q.intelligentsia) + (Q.soldiers_unrest * Q.soldiers) + (Q.underclass_unrest * Q.underclass) + (Q.students_unrest * Q.students)) / 100;

Q.migration = ((Q.workers_unrest - 50) * 0.0005
            + (Q.hunger - 10) * 0.01
            + (Q.disillusionment - 20) * 0.001
            + (Q.instability - 40) * 0.0001
            + (Q.unemployed - 8) * 0.005
			+ Q.migration_modifier
			- (Q.industry_gdp - 90) * 0.002
			- (100 - Q.industry_labor) * 0.002) / 5;

if (newWeek) {
Q.workers -= Q.migration;
Q.peasants += Q.migration;
Q.unemployed -= Q.migration; 
Q.migration_modifier *= 0.5; 
}


for (var c of Q.classes) {
    var class_votes = 0;
    for (var party of Q.parties) {
        if (Q[c+'_'+party] < 0) {
            Q[c+'_'+party] = 0;
        }
        class_votes += Q[c+'_'+party];
    }
    for (var party of Q.parties) {
        Q[c + '_' + party + '_normalized'] = 100*Q[c+'_'+party]/class_votes;

        Q[c + '_' + party + '_display'] = Math.round(100*Q[c+'_'+party]/class_votes);
    }
}

// console.log("=== B BY CLASS ===");
// for (var c of Q.classes) {
//     console.log(
//         c,
//         "B raw =", Q[c + "_b"],
//         "B normalized =", Q[c + "_b_normalized"]
//     );
// }


// calculate support for each of the parties
var total_support = 0; 
for (var party of Q.parties) {
    var party_support = 0;
    for (var c of Q.classes) {
        if (Q.old_demographics) { 
            party_support += Q[c]*Q[c+'_'+party];
        } else  { 
            party_support += Q[c]*Q[c+'_'+party+'_normalized'];
        } 
    }
    Q[party + '_support'] = party_support;
    total_support += party_support; 
}
// 2. normalize support (fraction)
for (var party of Q.parties) {
    Q[party+'_normalized'] = Q[party + '_support']/total_support;
    Q[party+'_votes'] = Math.round(Q[party+'_normalized']*100);
    Q[party+'_votes_display'] = Math.round(Q[party+'_normalized']*100);
}

// CABINET PATRONAGE
if (newWeek) {
    var ministry_weight = {
        prime: 0.5,
        foreign: 0.4, war: 0.4, interior: 0.4,
        finance: 0.3, food: 0.3, agriculture: 0.3, vesenkha: 0.3,
        trade: 0.2, transport: 0.2, labor: 0.2, justice: 0.2, education: 0.2,
        nationalities: 0.1, welfare: 0.1, local: 0.1, property: 0.1, posts: 0.1, palaces: 0.1
    };
    var party_prefix = {
        'Left-SR': 'lsr', 'SR': 'sr', 'Right-SR': 'right_sr',
        'Menshevik': 'm', 'Menshevik-Defensist': 'right_m', 'SD-Int': 'sdi',
        'NS': 'popular_socialist', 'Popular Socialist': 'popular_socialist', 'Trudovik': 'popular_socialist',
        'Kadet': 'k', 'Progressive': 'rightist', 'Octobrist': 'rightist'
    };
    for (var ministry in ministry_weight) {
        var holder = Q[ministry + '_minister_party'];
        if (!holder || holder == 'Bolshevik') continue;
        var prefix = party_prefix[holder];
        if (!prefix || Q[prefix + '_strength'] === undefined) continue;
        Q[prefix + '_strength'] += ministry_weight[ministry];
    }
}

if (newWeek) {
	if (Q.year == 1917) {
		Q.lsr_strength += 2; Q.left_m_strength += 1; Q.anarchist_strength += 0.2; Q.maximalist_strength += 0.5; Q.right_m_strength -= 0.5; Q.sr_strength -= 0.5; Q.right_sr_strength -= 0.5;
		
		Q.workers_lsr += (Q.workers_sr * 0.1) + (Q.workers_right_sr * 0.1); Q.soldiers_lsr += (Q.soldiers_sr * 0.03) + (Q.soldiers_right_sr * 0.1); Q.peasants_lsr += (Q.peasants_sr * 0.05) + (Q.peasants_right_sr * 0.05); 
		Q.workers_sr *= 0.9; Q.soldiers_sr *= 0.97; Q.peasants_sr *= 0.95;
		Q.workers_right_sr *= 0.9; Q.soldiers_right_sr *= 0.9; Q.peasants_right_sr *= 0.95;
		
		Q.workers_left_m += (Q.workers_m * 0.02) + (Q.workers_right_m *0.025); Q.soldiers_left_m += (Q.soldiers_m * 0.02) + (Q.soldiers_right_m *0.025);
		Q.workers_m *= 0.98; Q.soldiers_m *= 0.98;
		Q.workers_right_m *= 0.975; Q.soldiers_right_m *= 0.975; 
		
		if (Q.lsr_in_gov == 1) { 
			if (Q.sr_in_gov != 1) {
				Q.lsr_strength += 1; Q.sr_strength -= 0.5; Q.right_sr_strength -= 0.5;
				Q.peasants_lsr += (Q.peasants_sr * 0.05) + (Q.peasants_right_sr * 0.05);
				Q.peasants_sr *= 0.95; Q.peasants_right_sr *= 0.95; 
			} else {
				Q.lsr_strength += 0.25; Q.sr_strength -= 0.125; Q.right_sr_strength -= 0.125;
				Q.peasants_lsr += (Q.peasants_sr * 0.02) + (Q.peasants_right_sr * 0.02);
				Q.peasants_sr *= 0.98; Q.peasants_right_sr *= 0.98;
			}
		}

		if (Q.month == 11) { 
			Q.workers_b += (Q.workers_sr * 0.025) + (Q.workers_right_m * 0.15) + (Q.workers_m * 0.1) + (Q.workers_left_m * 0.05) + (Q.workers_sdi * 0.1);
			Q.workers_anarchist += (Q.workers_sr * 0.025); Q.workers_maximalist += (Q.workers_sr * 0.025);
			Q.workers_lsr += (Q.workers_sr * 0.025);
			Q.workers_sr *= 0.9; Q.workers_right_m *= 0.85; Q.workers_m *= 0.90; Q.workers_left_m *= 0.95; Q.workers_sdi *= 0.9; 
			
			Q.soldiers_b += (Q.soldiers_sr * 0.05) + (Q.soldiers_m * 0.05) + (Q.soldiers_other * 0.05); 
			Q.soldiers_lsr += (Q.soldiers_sr * 0.025);
			Q.soldiers_sr *= 0.925; Q.soldiers_m *= 0.95; Q.soldiers_other *= 0.95; 
		}
		
		if (Q.month == 12) { 
			Q.workers_b += (Q.workers_right_m * 0.05) + (Q.workers_m * 0.05) + (Q.workers_sdi * 0.05); 
			Q.workers_lsr += (Q.workers_b * 0.006); Q.soldiers_lsr += (Q.soldiers_b * 0.006);
			Q.workers_left_m += (Q.workers_b * 0.002); Q.workers_m += (Q.workers_b * 0.002); 
			Q.workers_b *= 0.99; Q.soldiers_b *= 0.994;
			Q.workers_right_m *= 0.95; Q.workers_m *= 0.95; Q.workers_sdi *= 0.95;
		}
	}
	if (Q.year == 1918 && Q.brest_signed != 1) { 
		if (Q.month > 1) {
			Q.workers_lsr += (Q.workers_b * 0.008); Q.soldiers_lsr += (Q.soldiers_b * 0.0045);
			Q.workers_left_m += (Q.workers_b * 0.003); Q.workers_m += (Q.workers_b * 0.002); 
			Q.workers_b *= 0.987; Q.soldiers_b *= 0.9955; 
		}
		if (Q.lsr_in_gov == 1) { 
			if (Q.sr_in_gov != 1) {
				Q.lsr_strength += 1.5; Q.sr_strength -= 0.75; Q.right_sr_strength -= 0.75;
				Q.peasants_lsr += (Q.peasants_sr * 0.1) + (Q.peasants_right_sr * 0.1);
				Q.peasants_sr *= 0.9; Q.peasants_right_sr *= 0.9; 
			} else {
				Q.lsr_strength += 0.1; Q.sr_strength -= 0.05; Q.right_sr_strength -= 0.05;
				Q.peasants_lsr += (Q.peasants_sr * 0.01) + (Q.peasants_right_sr * 0.01);
				Q.peasants_sr *= 0.99; Q.peasants_right_sr *= 0.99;
			}
		}
	}
	
	if (Q.is_peace == 1 && Q.brest_signed == 1) {
		var brest_rate = 1;
		if ((Q.lsr_soviet || 0) >= 30) {
			brest_rate = 0.5;
		}
		
		Q.lsr_strength += 1 * brest_rate; Q.sr_strength += 0.25 * brest_rate; Q.right_sr_strength += 0.25 * brest_rate; Q.left_m_strength += 0.25 * brest_rate; Q.m_strength += 0.25 * brest_rate; Q.right_m_strength += 0.25 * brest_rate; 
		
		Q.workers_lsr += (Q.workers_b * 0.015 * brest_rate); Q.peasants_lsr += (Q.peasants_b * 0.02 * brest_rate); 
		Q.workers_sr += (Q.workers_b * 0.0015 * brest_rate); Q.peasants_sr += (Q.peasants_b * 0.005 * brest_rate); 
		Q.workers_right_sr += (Q.workers_b * 0.0015 * brest_rate); 
		Q.workers_left_m += (Q.workers_b * 0.001 * brest_rate); Q.workers_m += (Q.workers_b * 0.001 * brest_rate); Q.workers_right_m += (Q.workers_b * 0.001 * brest_rate); 

		Q.workers_b *= 1 - (0.021 * brest_rate); Q.peasants_b *= 1 - (0.025 * brest_rate);
	}
}


// console.log("Disillusionment:", Q.disillusionment);
// console.log("none support:", Q.none_support);
// for (var party of Q.parties) {
//     console.log(party + ": " + Q[party + "_normalized"]);
// }
// for (var party of Q.parties) {
//     console.log(
//         party,
//         "raw:",
//         Q[party + "_support"],
//         "normalized:",
//         Q[party + "_normalized"]
//     );
// }
// console.log("workers_b:", Q.workers_b);
// console.log("workers_m:", Q.workers_m);
// console.log("workers_lsr:", Q.workers_lsr);
// console.log("workers_sr:", Q.workers_sr);


// set faction strength/dissent to 0
// re-calculate dissent.
for (var p of Q.parties) {
    var total_strength = 0;
    var total_dissent = 0;
    if (Q[p+"_factions"]) {
        for (var c of (Q[p+"_factions"])) {
            if (Q[c+'_dissent'] < 0) {
                Q[c+'_dissent'] = 0;
            } else if (Q[c+'_dissent'] >= 100) {
                Q[c+'_dissent'] = 99;
            }
            if (Q[c+'_strength'] < 0) {
                Q[c+'_strength'] = 0.1;
            }
            total_strength += Q[c+'_strength'];
        }
        for (var c of (Q[p+"_factions"])) {
            Q[c+'_strength'] = 100*Q[c+'_strength']/total_strength;
            total_dissent += Q[c+'_dissent']*Q[c+'_strength']/total_strength;
        }
        Q[p+'_dissent'] = 0.01*total_dissent;
        Q[p+'_percent_dissent'] = total_dissent;
        console.log(p+'_dissent', Q[p+'_dissent']);
    }
}

// should we normalize militia/defense force support levels? Or should they be treated like demographic supports? Normalizing would make support changes more dramatic.
// Normalize them, so that they're dramatic.
var total_workers_militia_loyalty = Q.workers_militia_independent;
for (var p of Q.workers_militia_parties) {
    total_workers_militia_loyalty += Q['workers_militia_' + p + '_loyalty'];
}
for (var p of Q.workers_militia_parties) {
    Q['workers_militia_' + p + '_loyalty'] = 100*Q['workers_militia_' + p + '_loyalty']/total_workers_militia_loyalty;
}
Q.workers_militia_independent = 100*Q.workers_militia_independent/total_workers_militia_loyalty;
// normalize city militia loyalty
var total_city_militia_loyalty = Q.city_militia_independent;
for (var p of Q.city_militia_parties) {
    total_city_militia_loyalty += Q['city_militia_' + p + '_loyalty'];
}
for (var p of Q.city_militia_parties) {
    Q['city_militia_' + p + '_loyalty'] = 100*Q['city_militia_' + p + '_loyalty']/total_city_militia_loyalty;
}
Q.city_militia_independent = 100*Q.city_militia_independent/total_city_militia_loyalty;

// Garrison loyalty is the same as that for the soldiers demographic as a whole.
var total_garrison_loyalty = 0;
for (var p of Q.parties) {
    total_garrison_loyalty += Q['soldiers_' + p];
}
non_independent = 0;
for (var p of Q.garrison_parties) {
    Q['garrison_' + p + '_loyalty'] = 100*Q['soldiers_' + p]/total_garrison_loyalty;
    non_independent += Q['garrison_' + p + '_loyalty'];
}
Q.garrison_independent = 100*(100-non_independent)/total_garrison_loyalty;



// EXPENDITURE

if (Q.sovnarkom_expend < 0.1) Q.sovnarkom_expend = 0.1;
if (Q.internal_expend < 0.1) Q.internal_expend = 0.1;
if (Q.foreignaffairs_expend < 0.1) Q.foreignaffairs_expend = 0.1;
if (Q.military_expend < 0.1) Q.military_expend = 0.1;
if (Q.enlightenment_expend < 0.1) Q.enlightenment_expend = 0.1;
if (Q.railways_expend < 0.1) Q.railways_expend = 0.1;
if (Q.trade_expend < 0.1) Q.trade_expend = 0.1;
if (Q.finance_expend < 0.1) Q.finance_expend = 0.1;
if (Q.justice_expend < 0.1) Q.justice_expend = 0.1;
if (Q.labor_expend < 0.1) Q.labor_expend = 0.1;
if (Q.agriculture_expend < 0.1) Q.agriculture_expend = 0.1;
if (Q.foodsupply_expend < 0.1) Q.foodsupply_expend = 0.1;
if (Q.posts_expend < 0.1) Q.posts_expend = 0.1;
if (Q.nationalities_expend < 0.1) Q.nationalities_expend = 0.1;
if (Q.welfare_expend < 0.1 && Q.welfare_founded != 1) Q.welfare_expend = 0;
if (Q.welfare_expend < 0.1 && Q.welfare_founded == 1) Q.welfare_expend = 0.1;
if (Q.vesenkha_expend < 0.1) Q.vesenkha_expend = 0.1;

Q.government_functions = (
    Q.sovnarkom_expend +
    Q.internal_expend +
    Q.foreignaffairs_expend +
    Q.military_expend +
    Q.enlightenment_expend +
    Q.railways_expend +
    Q.trade_expend +
    Q.finance_expend +
    Q.justice_expend +
    Q.labor_expend +
    Q.agriculture_expend +
    Q.foodsupply_expend +
    Q.posts_expend +
    Q.nationalities_expend +
    Q.welfare_expend +
    (Q.vesenkha_founded == 1 ? Q.vesenkha_expend : 0)
);

// INVESTOR CONFIDENCE
if (Q.investor_confidence === undefined) Q.investor_confidence = 0.45;
if (newWeek) {
    var top_bracket = (Q.income_tax_rate_1 + Q.income_tax_rate_2) / 2;
    var tax_burden = 0.25 * (Q.business_tax_rate - 1) + 0.12 * (Q.wealth_tax_rate - 1) + 0.1 * (top_bracket - 1.375)
        + 0.004 * Math.max(0, Q.syndicate_levy_rate - 15) * (Q.industries_syndicalized / 100);

    var nationalization_threat = (Q.nationalization_policy_large || 0) + (Q.nationalization_policy_medium || 0) + (Q.nationalization_policy_small || 0);
    var expropriation_risk = 0.04 * (Q.contributions_levied || 0) + 0.08 * (Q.safes_seized || 0) + 0.08 * (Q.banks_seized || 0)
        + 0.12 * (Q.repudiation || 0) + 0.03 * nationalization_threat + 0.03 * Math.max(0, Q.workers_control_policy - 1)
        + 0.015 * Math.max(0, Q.capital_flight_progress || 0);

    var disorder = Math.max(0, Q.instability - 30) / 150 + Math.max(0, Q.monthly_inflation - 5) / 100;
    var capital_pool = Math.min(1.2, Math.max(0, Q.elites_wealth + Q.middle_wealth) / 65);

    Q.investor_confidence_target = Math.min(1, Math.max(0, 0.25 + 0.4 * capital_pool - tax_burden - expropriation_risk - disorder));
    Q.investor_confidence += 0.15 * (Q.investor_confidence_target - Q.investor_confidence);
    Q.investor_confidence = Math.round(1000 * Q.investor_confidence) / 1000;

    if (Q.investor_confidence < 0.3) {
        Q.capital_flight_progress += 0.5 * (0.3 - Q.investor_confidence);
    }
    var flight_abroad = Math.max(0, 0.4 - Q.investor_confidence) * 0.01;
    Q.elites_wealth -= Q.elites_wealth * flight_abroad;
    Q.middle_wealth -= Q.middle_wealth * flight_abroad * 0.5;
}

// TARIFF EFFECTS
if (newWeek) {
    var tariff_base = {
        imp: { timber: 0, coal: 0, oil: 0, ore: 0.05, materials: 0.10, arms: 0.05, consumer: 0.30, agri: 0.10, machinery: 0.10, transport: 0.10, produce: 0 },
        exp: { timber: 0, coal: 0, oil: 0, ore: 0, materials: 0, arms: 0, consumer: 0, agri: 0, machinery: 0, transport: 0, produce: 0 }
    };
    var raised = function(kind, good) { return Math.max(0, (Q['tariff_' + kind + '_' + good] || 0) - tariff_base[kind][good]); };

    // dearer imports push up prices, most of all for consumer goods and food
    var price_weight = { consumer: 2, agri: 1, machinery: 1, transport: 0.5, coal: 1, oil: 0.75, timber: 0.5, ore: 0.25, materials: 0.5, arms: 0.25 };
    var imports_total = Math.max(0.01, Q.ind_imports || 0);
    var price_push = 0;
    for (var good in price_weight) {
        price_push += raised('imp', good) * price_weight[good] * Math.min(1, 10 * (Q['ind_imp_value_' + good] || 0) / imports_total);
    }
    price_push += raised('imp', 'produce') * 2 * (Q.hunger > 0 ? 1 : 0.3);
    if (Q.tariff_inflation === undefined) Q.tariff_inflation = 0;
    var tariff_step = 0.1 * (2 * price_push - Q.tariff_inflation);
    Q.tariff_inflation += tariff_step;
    Q.monthly_inflation = Math.max(0, Math.round((Q.monthly_inflation + tariff_step) * 100) / 100);

    // who pays the higher prices, or loses an export market
    var tariff_unrest = {
        imp: {
            consumer: { workers: 1, middle: 0.8, underclass: 0.6, intelligentsia: 0.4 },
            agri: { peasants: 0.6, kulaks: 1 },
            machinery: { elites: 0.4, workers: 0.2 },
            transport: { workers: 0.2 },
            coal: { workers: 0.4, underclass: 0.3 },
            oil: { workers: 0.2, underclass: 0.2 },
            materials: { workers: 0.2 },
            arms: { soldiers: 0.3 },
            produce: { workers: 1, underclass: 1 }
        },
        exp: {
            timber: { elites: 0.3, peasants: 0.2 },
            oil: { elites: 0.3 },
            ore: { elites: 0.3 },
            materials: { elites: 0.2 },
            coal: { elites: 0.2 },
            produce: { kulaks: 1.2, peasants: 0.8 }
        }
    };
    for (var kind in tariff_unrest) {
        for (var good in tariff_unrest[kind]) {
            var rise = raised(kind, good);
            if (rise <= 0) continue;
            for (var cohort in tariff_unrest[kind][good]) {
                Q[cohort + '_unrest'] += 0.4 * rise * tariff_unrest[kind][good][cohort];
            }
        }
    }

    // trading partners resent tariffs on what they sell us, and duties on what they buy
    var trade_partners = {
        uk: { imp: { machinery: 1, consumer: 1, transport: 0.8, coal: 1, materials: 0.5 }, exp: { timber: 1, produce: 1, oil: 0.6 } },
        france: { imp: { consumer: 1, arms: 0.8, materials: 0.5, machinery: 0.4 }, exp: { produce: 0.5, oil: 0.5 } },
        usa: { imp: { machinery: 1, agri: 1, transport: 1, arms: 0.6 }, exp: {} },
        japan: { imp: { arms: 1, consumer: 0.6 }, exp: {} },
        italy: { imp: { consumer: 0.6, materials: 0.4 }, exp: { produce: 0.6 } },
        germany: { imp: { machinery: 1, consumer: 0.8, materials: 0.8, agri: 0.6 }, exp: { produce: 1, timber: 0.8, ore: 0.5 } },
        austria: { imp: { consumer: 0.4, materials: 0.3 }, exp: { produce: 0.4 } }
    };
    for (var country in trade_partners) {
        var grievance = 0;
        for (var kind in trade_partners[country]) {
            for (var good in trade_partners[country][kind]) {
                grievance += raised(kind, good) * trade_partners[country][kind][good];
            }
        }
        if (grievance > 0) Q[country + '_relation'] = Math.max(0, Q[country + '_relation'] - 0.1 * grievance);
    }
}

// BLACK MARKET
if (Q.black_market === undefined) Q.black_market = 25;
if (newWeek) {
    var goods_fill = ((Q.ind_fill_consumer || 1) + (Q.ind_fill_agri || 1)) / 2;
    var illicit_pressure = 5
        + 0.6 * Math.max(0, Q.hunger)
        + 40 * Math.max(0, 1 - goods_fill)
        + Math.min(20, Math.max(0, Q.monthly_inflation))
        + 20 * Math.max(0, 1 - Q.trade_marketization / 100)
        + 0.5 * Math.max(0, Q.bagmen_strength)
        + 0.5 * Math.max(0, Q.unemployed)
        + 10 * (Q.price_controls || 0)
        + 15 * Math.min(2, ((Q.ind_smuggled || 0) + (Q.produce_smuggled || 0)) / Math.max(0.5, Q.customs || 0));
    var policing = Math.min(0.6, 0.3 * Q.finalefficacy_internal
        + (Q.cheka_founded == 1 ? Q.cheka * Q.cheka_militancy / 50 : 0));
    Q.black_market_target = Math.min(150, illicit_pressure * (1 - policing));
    Q.black_market += 0.1 * (Q.black_market_target - Q.black_market);
    Q.black_market = Math.round(100 * Math.max(0, Q.black_market)) / 100;

    var illicit_excess = Math.max(0, Q.black_market - 25);
    Q.workers_unrest += illicit_excess / 200;
    Q.underclass_unrest += illicit_excess / 300;
    Q.kulaks_wealth += illicit_excess / 1000;
    Q.finance_corruption = Math.min(1, Q.finance_corruption + illicit_excess / 20000);
}

// TAX EFFICACY
if (Q.tax_administration === undefined) Q.tax_administration = 0.35;
if (newWeek) {
    var clamp01 = function(x) { return Math.min(1, Math.max(0, x)); };
    var price_drag = Math.min(0.6, Q.monthly_inflation / 40) * (Q.tax_indexation == 1 ? 0.5 : 1);
    var order = clamp01(1 - Q.instability / 250);
    var evasion = function(classes) {
        var total = 0;
        for (var c of classes) total += Math.max(0, Q[c + '_unrest']);
        return clamp01(1 - (total / classes.length) / 250);
    };
    var nationalized = clamp01(Q.industries_nationalized / 100);
    var private_share = clamp01(Q.trade_marketization / 100);
    var illicit = clamp01((Q.black_market || 0) / 100);
    var hidden_wealth = clamp01(((Q.capital_flight_progress || 0) + (Q.contributions_levied || 0)) / 20);
    var enforcement = Q.tax_enforcement || 0;

    var income_target = (0.2 + 0.55 * Q.tax_administration + 0.15 * Q.finalefficacy_finance
        + (Q.tax_withholding == 1 ? 0.5 * nationalized : 0))
        * (1 - 0.6 * price_drag) * order * evasion(['elites', 'middle', 'workers', 'kulaks']) * (1 - 0.3 * illicit);

    var property_target = (0.45 + 0.5 * Q.tax_administration + 0.15 * Q.finalefficacy_finance
        + (Q.banks_seized == 1 ? 0.15 : 0))
        * (1 - 0.3 * price_drag) * order * evasion(['elites', 'middle', 'kulaks']) * (1 - 0.5 * hidden_wealth);

    var business_target = (0.75 + 0.3 * Q.tax_administration + 0.15 * Q.finalefficacy_finance
        + (Q.banks_seized == 1 ? 0.05 : 0))
        * (1 - 0.3 * price_drag) * order * (0.6 + 0.4 * private_share) * (1 - 0.6 * illicit);

    Q.income_tax_target = clamp01(income_target + enforcement);
    Q.wealth_tax_target = clamp01(property_target + enforcement);
    Q.business_tax_target = clamp01(business_target + 0.5 * enforcement);

    Q.income_tax_efficacy += 0.1 * (Q.income_tax_target - Q.income_tax_efficacy);
    Q.wealth_tax_efficacy += 0.1 * (Q.wealth_tax_target - Q.wealth_tax_efficacy);
    Q.business_tax_efficacy += 0.1 * (Q.business_tax_target - Q.business_tax_efficacy);

    Q.tax_enforcement = Math.max(0, enforcement * 0.85 - 0.005);
    Q.tax_administration = Math.max(0, Q.tax_administration - 0.002);
}

Q.income_tax_base_1 =
(
    (
        Q.elites *
        (75 - ((Q.elites_unrest / 10) * (Q.elites_strength / 100))) / 102
    )
    +
    (
        Q.middle *
        (6.25 - ((Q.middle_unrest / 10) * (Q.middle_strength / 100))) / 102
    )
);

Q.income_tax_base_2 =
(
    (
        Q.elites *
        (25 - ((Q.elites_unrest / 10) * (Q.elites_strength / 100))) / 253
    )
    +
    (
        Q.middle *
        (25 - ((Q.middle_unrest / 10) * (Q.middle_strength / 100))) / 253
    )
    +
    (
        Q.intelligentsia *
        (12.5 - ((Q.intelligentsia_unrest / 10) * (Q.intelligentsia_strength / 100))) / 253
    )
);

Q.income_tax_base_3 =
(
    (
        Q.middle *
        (68.75 - ((Q.middle_unrest / 10) * (Q.middle_strength / 100))) / 852
    )
    +
    (
        Q.intelligentsia *
        (50 - ((Q.intelligentsia_unrest / 10) * (Q.intelligentsia_strength / 100))) / 852
    )
    +
    (
        Q.kulaks *
        (25 - ((Q.kulaks_unrest / 10) * (Q.kulaks_strength / 100))) / 852
    )
);

Q.income_tax_base_4 =
(
    (
        Q.kulaks *
        (75 - ((Q.kulaks_unrest / 10) * (Q.kulaks_strength / 100))) / 1709
    )
    +
    (
        Q.workers *
        (75 - ((Q.workers_unrest / 10) * (Q.workers_strength / 100))) / 1709
    )
);

Q.income_tax_base_5 =
(
    (
        Q.peasants *
        (75 - ((Q.peasants_unrest / 10) * (Q.peasants_strength / 100))) / 28316
    )
    +
    (
        Q.workers *
        (25 - ((Q.workers_unrest / 10) * (Q.workers_strength / 100))) / 28316
    )
);


// harder brackets need far stronger tax administration to collect
var income_collection = (Q.income_tax_efficacy / 4 * 3) + (Q.finalefficacy_finance / 4);
var bracket_difficulty = [0.6, 0.85, 1.1, 1.5, 2.5];
Q.income_tax_base_5 *= Math.min(1.5, Math.max(0.25, Q.food_sold / 0.135));
Q.income_tax = 0;
for (var bracket = 1; bracket <= 5; bracket++) {
    var reach = Math.pow(Math.min(1, Math.max(0, income_collection)), bracket_difficulty[bracket - 1]);
    Q['income_tax_collection_' + bracket] = reach;
    Q['income_tax_yield_' + bracket] = Q['income_tax_base_' + bracket] * reach;
    Q['income_tax_' + bracket] = Q['income_tax_yield_' + bracket] * window.taxCurve(Q['income_tax_rate_' + bracket]);
    Q.income_tax += Q['income_tax_' + bracket];
}


Q.property_tax =
(
    (
        (
            Q.elites *
            (100 - ((Q.elites_unrest / 10) * (Q.elites_strength / 100))) / 100
        )
        *
        (Q.elites_wealth / 50)
    )
    +
    (
        (
            Q.middle *
            (100 - ((Q.middle_unrest / 10) * (Q.middle_strength / 100))) / 100
        )
        *
        (Q.middle_wealth / 500)
    )
    +
    (
        (
            Q.intelligentsia *
            (75 - ((Q.intelligentsia_unrest / 10) * (Q.intelligentsia_strength / 100))) / 100
        )
        *
        (Q.intelligentsia_wealth / 500)
    )
    +
    (
        (
            Q.kulaks *
            (75 - ((Q.kulaks_unrest / 10) * (Q.kulaks_strength / 100))) / 100
        )
        *
        (Q.kulaks_wealth / 5000)
    )
    +
    (
        (
            Q.workers *
            (100 - ((Q.workers_unrest / 10) * (Q.workers_strength / 100))) / 100
        )
        *
        (Q.workers_wealth / 2500)
    )
    +
    (
        (
            Q.peasants *
            (75 - ((Q.peasants_unrest / 10) * (Q.peasants_strength / 100))) / 100
        )
        *
        (Q.peasants_wealth / 7500)
    )
)
*
window.taxCurve(Q.wealth_tax_rate)
*
(
    ((Q.wealth_tax_efficacy / 4 * 3) + (Q.finalefficacy_finance / 4))
);


Q.business_tax =
(
    (
        Q.elites *
        (100 - ((Q.elites_unrest / 10) * (Q.elites_strength / 100))) / 100
        *
        (Q.elites_business / 50)
    )
    +
    (
        Q.middle *
        (100 - ((Q.middle_unrest / 10) * (Q.middle_strength / 100))) / 100
        *
        (Q.middle_business / 500)
    )
)
*
window.taxCurve(Q.business_tax_rate)
*
(
    ((Q.business_tax_efficacy / 4 * 3) + (Q.finalefficacy_finance / 4))
);

// revenue per point of rate, for the estimates on the finance page
if (Q.wealth_tax_rate > 0) Q.property_tax_yield = Q.property_tax / window.taxCurve(Q.wealth_tax_rate);
if (Q.business_tax_rate > 0) Q.business_tax_yield = Q.business_tax / window.taxCurve(Q.business_tax_rate);
if (Q.syndicate_levy_rate > 0) Q.syndicate_levy_yield = Q.syndicate_levy / Q.syndicate_levy_rate;

if (Q.bagmen_tax == 1) {
	Q.business_tax += (Q.bagmen_strength / 200);
	if (newWeek) Q.bagmen_strength *= 0.98;
}


Q.interest = 0;
for (var loans of Q.loans) {
    Q.interest += loans.principal * loans.rate;
}

Q.interest += (
    (Q.bonds * (Q.bond_rate / 100)) +
    (Q.bank_advances * 0.02)
);

Q.expenditure = Math.round(
    (
    Q.interest +
    Q.indemnities +
    Q.government_functions +
    Q.enterprises_expenditure +
    Q.ind_subsidies +
    (Q.deferred_payments || 0)
    ) * 100
) / 100;


Q.income = Math.round(
    (
    Q.income_tax +
    Q.property_tax +
    Q.business_tax +
    Q.monopolies +
    Q.customs +
    Q.railway_revenue +
    Q.enterprises_revenue +
    Q.syndicate_levy
    ) * 100
) / 100;

Q.publicdebt = Math.round(
    Q.loans.reduce(function(total, loan) {
        return total + loan.principal;
    }, 0) +
    Q.bonds +
    Q.bank_advances
);



// EDUCATION
if (newWeek) {
Q.urban_schools += (Q.lower_school_funding / 10) + (Q.instability / 100) + Q.school_construction;
Q.rural_schools += (Q.lower_school_funding / 10) + (Q.instability / 100) + Q.school_construction * 0.75;

Q.urban_literacy += Q.urban_schools * 0.00007 * Q.lower_school_funding;
Q.rural_literacy += Q.rural_schools * 0.00005 * Q.lower_school_funding;
}
Q.university_capacity = (Q.higher_schools * 0.0000007);

Q.university_policy = {
    elites: 0.40,
    middle: 0.30,
    workers: 0.15,
    kulaks: 0.10,
    peasants: 0.05,
};

Q.eligible = {};
Q.eligible.elites = (Q.elites * 0.000075 * Q.elite_university_access);
Q.eligible.middle = (Q.middle * 0.000055 * Q.middle_university_access);
Q.eligible.workers = (Q.workers * 0.00005 * Q.workers_university_access * (Q.urban_literacy / 100));
Q.eligible.kulaks = (Q.kulaks * 0.00004 * Q.kulaks_university_access * (Q.rural_literacy / 100));
Q.eligible.peasants = (Q.peasants * 0.000025 * Q.peasants_university_access * (Q.rural_literacy / 100));

Q.desired_elites = Q.university_capacity * Q.university_policy.elites;
Q.desired_workers = Q.university_capacity * Q.university_policy.workers;
Q.desired_peasants = Q.university_capacity * Q.university_policy.peasants;
Q.desired_middle = Q.university_capacity * Q.university_policy.middle;

Q.enrolled = {}; 
Q.enrolled.elites = Math.min(Q.university_capacity * Q.university_policy.elites, Q.eligible.elites); 
Q.enrolled.middle = Math.min(Q.university_capacity * Q.university_policy.middle, Q.eligible.middle);
Q.enrolled.workers = Math.min(Q.university_capacity * Q.university_policy.workers, Q.eligible.workers);
Q.enrolled.kulaks = Math.min(Q.university_capacity * Q.university_policy.kulaks, Q.eligible.kulaks);
Q.enrolled.peasants = Math.min(Q.university_capacity * Q.university_policy.peasants, Q.eligible.peasants);

Q.used = Q.enrolled.elites + Q.enrolled.middle + Q.enrolled.workers + Q.enrolled.kulaks + Q.enrolled.peasants;
Q.unused = Q.university_capacity - Q.used;
while (Q.unused > 0) { 
	Q.remaining = {
		elites: Q.eligible.elites - Q.enrolled.elites,
		middle: Q.eligible.middle - Q.enrolled.middle, 
		workers: Q.eligible.workers - Q.enrolled.workers,
		kulaks: Q.eligible.kulaks - Q.enrolled.kulaks, 
		peasants: Q.eligible.peasants - Q.enrolled.peasants, 
	};
	Q.remaining_weight =
		(Q.remaining.elites > 0 ? Q.university_policy.elites : 0) +
		(Q.remaining.middle > 0 ? Q.university_policy.middle : 0) + 
		(Q.remaining.workers > 0 ? Q.university_policy.workers : 0) +
		(Q.remaining.kulaks > 0 ? Q.university_policy.kulaks : 0) +
		(Q.remaining.peasants > 0 ? Q.university_policy.peasants : 0);
	if (Q.remaining_weight <= 0) {
		break;
	} 

	Q.additional_elites = Q.remaining.elites > 0 ? Math.min(Q.remaining.elites, Q.unused * Q.university_policy.elites / Q.remaining_weight) : 0;
	Q.additional_middle = Q.remaining.middle > 0 ? Math.min(Q.remaining.middle, Q.unused * Q.university_policy.middle / Q.remaining_weight ) : 0; 	
	Q.additional_workers = Q.remaining.workers > 0 ? Math.min(Q.remaining.workers, Q.unused * Q.university_policy.workers / Q.remaining_weight ) : 0;
	Q.additional_kulaks = Q.remaining.kulaks > 0 ? Math.min(Q.remaining.kulaks, Q.unused * Q.university_policy.kulaks / Q.remaining_weight ) : 0;
	Q.additional_peasants = Q.remaining.peasants > 0 ? Math.min(Q.remaining.peasants, Q.unused * Q.university_policy.peasants / Q.remaining_weight ) : 0;

	Q.enrolled.elites += Q.additional_elites;
	Q.enrolled.middle += Q.additional_middle; 
	Q.enrolled.workers += Q.additional_workers;
	Q.enrolled.kulaks += Q.additional_kulaks; 
	Q.enrolled.peasants += Q.additional_peasants;

	Q.new_used = Q.enrolled.elites + Q.enrolled.middle + Q.enrolled.workers + Q.enrolled.kulaks + Q.enrolled.peasants;
	
	if (Q.new_used == Q.used) {
		break;
	}
	Q.used = Q.new_used;
	Q.unused = Q.university_capacity - Q.used;
}


if (newWeek) {
Q.elites -= Q.enrolled.elites;
Q.middle -= Q.enrolled.middle; 
Q.workers -= Q.enrolled.workers;
Q.kulaks -= Q.enrolled.kulaks; 
Q.peasants -= Q.enrolled.peasants;
Q.students += Q.enrolled.elites + Q.enrolled.middle + Q.enrolled.workers + Q.enrolled.kulaks + Q.enrolled.peasants;

// Party Schools
Q.students += Q.party_schools * 0.00000007;
Q.workers -= (Q.party_schools * 0.00000007) / 0.33;
Q.soldiers -= (Q.party_schools * 0.00000007) / 0.33;
Q.intelligentsia -= (Q.party_schools * 0.00000007) / 0.33;

//Graduation
Q.graduates = (Q.students / 4) * Q.finalefficacy_enlightenment * Q.school_funding;
Q.intelligentsia += Q.graduates * Math.min(1, Q.intelligentsia_strength / 50) * 0.25;
Q.graduates *= 0.75; 
Q.red_graduates = Math.min(Q.graduates, Q.graduates * (Q.school_loyalty * 0.5));
Q.red_specialists += Q.red_graduates;
Q.bourgeois_specialists += Q.graduates - Q.red_graduates; 
Q.red_specialists += (Q.students / 4) * Q.finalefficacy_enlightenment * Q.school_funding * Q.party_schools;
}

// console.log("=== UNIVERSITY ===");
// console.log("Capacity:", Q.university_capacity);
// console.log("Eligible:", Q.eligible);
// console.log("Enrolled:", Q.enrolled);
// console.log("Used:", Q.used);
// console.log("Unused:", Q.unused);
// console.log("Remaining:", Q.remaining);
// console.log("Remaining weight:", Q.remaining_weight);
// console.log("Population after enrollment:", {
//     elites: Q.elites,
//     middle: Q.middle,
//     workers: Q.workers,
//     kulaks: Q.kulaks,
//     peasants: Q.peasants,
//     students: Q.students,
// 		red_specialists: Q.red_specialists,
// 		bourgeois_specialists: Q.bourgeois_specialists,
// 		intelligentsia: Q.intelligentsia
// });



// 1. update dates
if (newWeek) {
	window.mapPostTurn();
    Q.week_actions = 0;
    Q.time += 1;
    Q.week += 1;
    if (Q.week >= 5) {
        Q.month += 1;
        Q.week = 1;

    }
    if (Q.month >= 13) {
        Q.month = 1;
        Q.year += 1;
    }

if (Q.year == 1917 && Q.month == 11 && Q.week == 1) Q.gdp_index = 53; 
if (Q.year == 1917 && Q.month == 11 && Q.week == 2) Q.gdp_index = 49; 
if (Q.year == 1917 && Q.month == 11 && Q.week == 2) Q.hunger = 25; 
if (Q.year == 1917 && Q.month == 11 && Q.week == 2) {
    Q.monthly_inflation = 15;
    Q.inflation = Math.round(1000*(Math.pow(1+0.01*Q.monthly_inflation, 12) - 1))/10;
}


    // update records
    if (Q.time > 0) {
        var party_support_results = {'date': new Date(Q.year, Q.month - 1, 1+Q.week*7)};
        for (var party of Q.soviet_parties) {
            party_support_results[party] = Q[party + '_soviet'];
        }
        party_support_results.right_sr = Q.right_sr_soviet_votes_dec || 0;
		if (Q.right_sr_split != 1) {
			party_support_results.sr =
		        (party_support_results.sr || 0) +
		        (party_support_results.right_sr || 0);
			party_support_results.right_sr = 0;
		}
		if (Q.right_m_split != 1) {
			party_support_results.m =
		        (party_support_results.m || 0) +
		        (party_support_results.right_m || 0);
			party_support_results.right_m = 0;
		}
		if (Q.left_m_split != 1) {
			party_support_results.m =
		        (party_support_results.m || 0) +
		        (party_support_results.left_m || 0);
			party_support_results.left_m = 0;
		}
		party_support_results.other =
	        (party_support_results.other || 0) +
	        (party_support_results.sdi || 0) +
			(party_support_results.maximalist || 0) + 
			(party_support_results.anarchist || 0);
		party_support_results.sdi = 0;
		party_support_results.maximalist = 0;
		party_support_results.anarchist = 0;

		//	console.log("party_support_results.sr:", party_support_results.sr);
		//	console.log("party_support_results.right_sr:", party_support_results.right_sr);
		//	console.log("party_support_results.lsr:", party_support_results.lsr);
		//	console.log("party_support_results.left_m:", party_support_results.left_m);
		//	console.log("party_support_results.m:", party_support_results.m);
		//	console.log("party_support_results.right_m:", party_support_results.right_m);
		//	console.log("party_support_results.sdi:", party_support_results.sdi);
		//	console.log("party_support_results.anarchist:", party_support_results.anarchist);
		//	console.log("party_support_results.maximalist:", party_support_results.maximalist);
    }
    if (Q.b_soviet !== undefined) Q.soviet_support_records.push(party_support_results);


    // sector shares of gdp
    var gsum = Q.ag_gdp*0.45 + Q.industry_gdp*0.40 + Q.trade_gdp*0.10 + Q.government_gdp*0.05;
    var gk = gsum > 0 ? Q.gdp_index / gsum : 1;
    Q.economic_records.push({'date': new Date(Q.year, Q.month - 1, 1+Q.week*7),
                             'inflation': Q.inflation,
                             'unemployment': Q.unemployed,
                             'industry': Q.industry,
                             'hunger': Q.hunger,
							 'gdp': Q.gdp_index,
							 'monthly_inflation': Q.monthly_inflation,
							 'gdp_ag': Math.round(Q.ag_gdp*0.45*10*gk)/10,
							 'gdp_industry': Math.round(Q.industry_gdp*0.40*10*gk)/10,
							 'gdp_trade': Math.round(Q.trade_gdp*0.10*10*gk)/10,
							 'gdp_government': Math.round(Q.government_gdp*0.05*10*gk)/10
});
window.economicRecords = Q.economic_records;

    // Update Soviet representation on every new week
    var petrograd_classes = ["workers", "soldiers"];

    for (var c of petrograd_classes) {
        var class_votes = 0;
        for (var party of Q.parties) {
            if (party == "none") {
                continue;
            }
            if (!Q[c+'_'+party] || Q[c+'_'+party] < 0) {
                Q[c+'_'+party] = 0;
            }
            class_votes += Q[c+'_'+party];
        }
        for (var party of Q.parties) {
            Q[c + '_' + party + '_normalized'] = 100*Q[c+'_'+party]/class_votes;
            Q[c + '_' + party + '_display'] = Math.round(100*Q[c+'_'+party]/class_votes);
        }
    }
    // 1. calculate support for each of the parties
    var total_support = 0;
    for (var party of Q.parties) {
        if (party == "none") {
            continue;
        }
        var party_support = 0;
        for (var c of petrograd_classes) {
            party_support += Q[c + '_petrograd']*Q[c+'_'+party+'_normalized'];
        }
        if (Q[party + '_soviet_bonus']) {
          party_support += Q[party + '_soviet_bonus'];
        }
        Q[party + '_support'] = party_support;
        total_support += party_support;
    }
    // 2. normalize support (fraction)
    // 3. Round to integers
    // round to 1 decimal instead of rounding to integers
    // to do that, we multiply party_normalized*1000 and divide the rounded number by 10.
    for (var party of Q.parties) {
        if (party == "none") {
            continue;
        }
        Q[party+'_soviet_normalized'] = Q[party + '_support']/total_support;
        Q[party+'_soviet_votes_dec'] = Math.round(Q[party+'_soviet_normalized']*1000)/10;
        Q[party+'_soviet_votes'] = Math.round(Q[party+'_soviet_normalized']*100);
        Q[party + '_soviet_votes_disp'] = Q[party+'_soviet_votes_dec'].toFixed(1);
    }
    for (var party of Q.soviet_parties) {
        if (party != "other" && Q[party + '_soviet_votes_dec'] !== undefined) Q[party + '_soviet'] = Q[party + '_soviet_votes_dec'];
    }
    Q.other_soviet = Math.round(10*((Q.popular_socialist_soviet_votes_dec || 0) + (Q.other_soviet_votes_dec || 0) + (Q.k_soviet_votes_dec || 0) + (Q.conservative_soviet_votes_dec || 0)))/10;
    if (Q.internationalist_split) {
        Q.internationalist_soviet = Q.internationalist_soviet_votes_dec;
    }
    if (Q.defensist_split) {
        Q.defensist_soviet = Q.defensist_soviet_votes_dec;
    }
    if (Q.right_sr_split) {
        Q.right_sr_soviet = Q.right_sr_soviet_votes_dec;
    }

    // decrement timers
    for (var timer of Q.timers) {
        if (Q[timer+'_timer'] && Q[timer+'_timer'] > 0) {
            Q[timer+'_timer'] -= 1;
        }
    }

    // military movement capacity
    Q.movement_capacity = Math.round(0.001*Q.military_trains*Q.train_capacity/100);
    Q.soldiers_moved = 0;


    // militia loyalties are affected by support... /////////
    if (Q.workers_m_normalized < Q.workers_militia_m_loyalty) {
        Q.workers_militia_m_loyalty -= 1;
    }
    if (Q.workers_b_normalized < Q.workers_militia_b_loyalty) {
        Q.workers_militia_b_loyalty -= 1;
    }
    if (Q.workers_sr_normalized < Q.workers_militia_sr_loyalty) {
        Q.workers_militia_sr_loyalty -= 1;
    }
    // War exhaustion changes - increase by 1 every week
    if (!Q.is_armistice && !Q.is_peace && !Q.allied_victory && Q.month >= 4) {
        Q.war_weariness += 1;
        Q.soldiers_unrest += 0.2;
    }

    // Soldier unrest increases up to war weariness...
    if (Q.soldiers_unrest < Q.war_weariness) {
        Q.soldiers_unrest += 1;
    }
    if (Q.soldiers_unrest < Q.war_weariness + 20) {
        Q.soldiers_unrest += 1;
    }

    // Calculate strengths on each of the enemy fronts - just in case the enemy might want to attack!!!
    for (var ef of Q.enemy_fronts) {
        var attacking_soldiers = Q[ef + '_enemy_soldiers'];
        var attacking_morale = Q[ef + '_enemy_morale'];
        var attacking_discipline = Q[ef + '_enemy_discipline'];
        var attacking_supply = Q[ef + '_enemy_supply_quality'];
        Q[ef + '_attack_strength'] = attacking_soldiers*attacking_morale*attacking_discipline*Math.pow(attacking_supply, 1.5);
        console.log(Q[ef + '_attack_strength']);
    }
    for (var front of Q.fronts) {
        var defending_soldiers = Q[front + '_front_soldiers'];
        Q[front+'_defense_strength'] = defending_soldiers*Q.morale*Q.morale*Math.pow(Q.supply_quality, 1.5)*(1+Q.defense_bonus/2);
    }
    Q.northern_ratio = Q.northwestern_attack_strength/Q.northern_defense_strength;
    Q.western_ratio = Q.northwestern_attack_strength/Q.western_defense_strength;
    Q.southwestern_ratio = Q.southwestern_attack_strength/Q.southwestern_defense_strength;
    Q.romanian_ratio = Q.southwestern_attack_strength/Q.romanian_defense_strength;
    Q.caucasus_ratio = Q.caucasus_attack_strength/Q.caucasus_front_defense_strength;
    // find the highest ratio of attack power to defensive power
    Q.best_front = "northern";
    Q.best_enemy_front = "northwestern";
    Q.best_front_ratio = 0;
    for (var front of Q.fronts) {
        if (Q[front + "_ratio"] > Q.best_front_ratio) {
            Q.best_front = front;
            Q.best_enemy_front = Q.fronts_to_enemy[front];
            Q.best_front_ratio = Q[front + "_ratio"];
        }
    }
    console.log("best attacking front:", Q.best_front, Q.best_front_ratio);

} else if (Q.week_actions >= 0 && Q.current_player < Q.n_players) {
    // If there are more players...
    // production & support changes only happen after all players have gone
    Q.week_actions = 0;
    Q.current_player += 1;
    Q.player_party = Q['player'+current_player+'_party'];
    Q.player_party_name = Q.party_name_map[Q.player_party];
}



Q.has_event = 0;
// check if there are any cards in #event, and then go to main if not.
var scene = this.game.scenes['post_event.events_choice'];
var choices = this._compileChoices(scene);
if (choices && choices[0].title != "Continue...") {
    Q.has_event = 1;
} else {
    has_event = 0;
}

Q.war_progress = Q.northern_progress + Q.western_progress + Q.southwestern_progress + Q.romanian_progress + Q.caucasus_progress;

// update player details
if (Q.player_party == "m") {
    Q.player_in_exco = Q.m_in_exco;
    Q.player_in_gov = Q.m_in_gov;
    Q.player_in_soviet = Q.m_in_soviet;
} else if (Q.player_party == "b") {
    Q.player_in_exco = Q.b_in_exco;
    Q.player_in_gov = Q.b_in_gov;
    Q.player_in_soviet = Q.b_in_soviet;
} else if (Q.player_party == "sr") {
    Q.player_in_exco = Q.sr_in_exco;
    Q.player_in_gov = Q.sr_in_gov;
    Q.player_in_soviet = Q.sr_in_soviet;
} else if (Q.player_party == "k") {
    Q.player_in_exco = Q.k_in_exco;
    Q.player_in_gov = Q.k_in_gov;
    Q.player_in_soviet = Q.k_in_soviet;
}

// FINANCE
Q.budget_balance = Math.round((Q.income - Q.expenditure) * 100) / 100;
// deficit spending feeds inflation, a surplus eases it
var deficit = Math.max(0, -Q.budget_balance);
if (Q.deficit_reference === undefined) Q.deficit_reference = deficit;
if (Q.deficit_inflation === undefined) Q.deficit_inflation = 0;
if (newWeek) {
    var deficit_target = 0.4 * (deficit - Q.deficit_reference);
    var deficit_step = 0.1 * (deficit_target - Q.deficit_inflation);
    Q.deficit_inflation += deficit_step;
    Q.monthly_inflation = Math.max(0, Math.round((Q.monthly_inflation + deficit_step) * 100) / 100);
}

// black market prices pull official prices up
if (Q.black_market_inflation === undefined) Q.black_market_inflation = 0;
if (newWeek) {
    var illicit_target = 0.04 * (Q.black_market - 25);
    var illicit_step = 0.1 * (illicit_target - Q.black_market_inflation);
    Q.black_market_inflation += illicit_step;
    Q.monthly_inflation = Math.max(0, Math.round((Q.monthly_inflation + illicit_step) * 100) / 100);
}

// inflation erodes debts fixed in roubles
if (newWeek) {
    var debt_erosion = 1 - 0.5 * (1 - Math.pow(1 + Math.max(0, Q.monthly_inflation) / 100, -12 / 52));
    Q.bonds = Math.round(Q.bonds * debt_erosion * 100) / 100;
    Q.bank_advances = Math.round(Q.bank_advances * debt_erosion * 100) / 100;
    for (var loan of Q.loans) {
        if (loan.lender == "Russia") loan.principal = Math.round(loan.principal * debt_erosion * 1000) / 1000;
    }
}
if (Q.gdp_growth === undefined) Q.gdp_growth = 0;
if (newWeek && Q.gdp_last > 0) {
    Q.gdp_growth = Math.round((Q.gdp_index / Q.gdp_last - 1) * 1000) / 10;
}
if (newWeek || !Q.gdp_last) Q.gdp_last = Q.gdp_index;

!}
on-departure: {!
// TODO: set historical/international events
if (Q.month == 4 && Q.week == 1) {
    Q.historical_event = "Formation of the USPD - The venerable Social Democratic Party of Germany has split, with the anti-war grouping forming the Independent Social Democratic Party of Germany, or USPD. Some in this faction are urging revolutionary action to overthrow the Kaiser and end the war.";
} else if (Q.month == 4 && Q.week == 3) {
    Q.historical_event = "The Nivelle Offensive - French commander-in-chief Robert Nivelle has ordered a large-scale offensive against German lines in Belgium. The offensive has been a disaster for the Entente, and French troops are on the verge of mutiny.";
} else {
    Q.historical_event = 0;
}
!}
go-to: events_choice if has_event = 1; main if has_event = 0 and difficulty = 0; main.main_easy if has_event = 0 and difficulty < 0; main.main_hard if has_event = 0 and difficulty > 0

= Week [+ week +], [+ month : month +] [+ year +]

@events_choice

- #event

# go-to: main

# This scene is solely for updating numbers after events, and routing to special events.

# TODO: don't have to do event dispatch here - we can just have a tag with a maximum number
