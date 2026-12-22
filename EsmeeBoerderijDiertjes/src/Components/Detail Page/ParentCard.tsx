import { BunnyParent } from "@/types/types";
import { View, StyleSheet, Text, Image } from "react-native";

const formatDate = (date: string | null | undefined) => {
  if (!date) return "Onbekend";
  return new Date(date).toLocaleDateString("nl-BE");
};

interface ParentCardProps {
  role: "VADER" | "MOEDER";
  parent: BunnyParent | null;
  isMale: boolean;
}

const ParentCard = ({ role, parent, isMale }: ParentCardProps) => {
  const badgeColor = isMale ? "#C47A53" : "#C47A53";
  const symbol = isMale ? "♂" : "♀";

  return (
    <View style={styles.parentColumn}>
      <Text style={styles.roleLabel}>{role}</Text>

      <View style={styles.parentAvatarWrapper}>
        <Image
          source={
            parent?.image_url
              ? { uri: parent.image_url }
              : require("@/assets/images/placeholder.jpg")
          }
          style={styles.parentAvatar}
        />
        <View style={[styles.genderBadge, { backgroundColor: badgeColor }]}>
          <Text style={styles.genderSymbol}>{symbol}</Text>
        </View>
      </View>

      <View style={styles.parentCard}>
        <Text style={styles.parentName}>{parent?.name ?? "Onbekend"}</Text>

        {parent ? (
          <>
            <Text style={styles.parentSub}>
              {formatDate(parent.birth_date)}
            </Text>
            <Text style={styles.parentSub}>{parent.color || "-"}</Text>

            <View style={styles.infoPill}>
              <Text style={styles.infoLabel}>Geboorteplaats</Text>
              <Text style={styles.infoValue}>
                {parent.birthplace || "Onbekend"}
              </Text>
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.infoLabel}>Ras</Text>
              <Text style={styles.infoValue}>{parent.race || "Onbekend"}</Text>
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.infoLabel}>Huidige eigenaar</Text>
              <Text style={styles.infoValue}>
                {parent.current_owner || "Onbekend"}
              </Text>
            </View>

            {parent.previous_owner ? (
              <View style={styles.infoBlock}>
                <Text style={styles.infoLabel}>Vorige eigenaar</Text>
                <Text style={styles.infoValue}>{parent.previous_owner}</Text>
              </View>
            ) : null}

            <View style={styles.statusBlock}>
              {parent.alive === false ? (
                <>
                  <Text style={styles.statusDeceased}>
                    Gestorven op {formatDate(parent.death_date)}
                  </Text>
                  {parent.cause_of_death ? (
                    <Text style={styles.statusSub}>{parent.cause_of_death}</Text>
                  ) : null}
                </>
              ) : parent.alive === true ? (
                <Text style={styles.statusAlive}>Leeft nog</Text>
              ) : (
                <Text style={styles.statusSub}>Status onbekend</Text>
              )}
            </View>
          </>
        ) : (
          <Text style={styles.emptyText}>Nog geen gegevens toegevoegd.</Text>
        )}
      </View>
    </View>
  );
};

export default ParentCard;

const styles = StyleSheet.create({
  parentColumn: {
    flex: 1,
    alignItems: "center",
  },
  roleLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: "#3F7A56",
    marginBottom: 8,
  },
  parentAvatarWrapper: {
    zIndex: 2,
    marginBottom: -38,
  },
  parentAvatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    backgroundColor: "#EFECE6",
  },
  genderBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#C47A53",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  genderSymbol: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 15,
  },
  parentCard: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E4DDD0",
    paddingTop: 46,
    paddingBottom: 14,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  parentName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#22201D",
    textAlign: "center",
  },
  parentSub: {
    fontSize: 12,
    color: "#6B675E",
    textAlign: "center",
    marginTop: 2,
  },
  infoPill: {
    width: "100%",
    backgroundColor: "#E6E0D5",
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginTop: 10,
  },
  infoBlock: {
    width: "100%",
    marginTop: 8,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B675E",
  },
  infoValue: {
    fontSize: 12,
    color: "#22201D",
    marginTop: 1,
  },
  statusBlock: {
    width: "100%",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E0D9CB",
  },
  statusAlive: {
    fontSize: 12,
    fontWeight: "600",
    color: "#3F7A56",
  },
  statusDeceased: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9A4A42",
  },
  statusSub: {
    fontSize: 11,
    color: "#6B675E",
    marginTop: 2,
  },
  emptyText: {
    fontSize: 12,
    color: "#8A857B",
    textAlign: "center",
    marginTop: 8,
  },
})