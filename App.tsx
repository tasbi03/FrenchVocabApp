
import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  SafeAreaView,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { vocab } from "./data/vocab";

const HARD_WORDS_STORAGE_KEY = "hardWordIds";
const ALL_SECTIONS = "All Sections";
const ALL_TYPES = "All Types";

function makeTitle(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function HomeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [hardWordIds, setHardWordIds] = useState<string[]>([]);
  const [reviewMode, setReviewMode] = useState<"all" | "hard">("all");
  const [searchText, setSearchText] = useState("");
  const [selectedSection, setSelectedSection] = useState(ALL_SECTIONS);
  const [selectedType, setSelectedType] = useState(ALL_TYPES);
  const [showFilters, setShowFilters] = useState(false);

  const sections = useMemo(() => {
    return [
      ALL_SECTIONS,
      ...Array.from(new Set(vocab.map((item) => item.section))),
    ];
  }, []);

  const wordTypes = useMemo(() => {
    return [ALL_TYPES, ...Array.from(new Set(vocab.map((item) => item.type)))];
  }, []);

  const wordsByReviewMode =
    reviewMode === "hard"
      ? vocab.filter((item) => hardWordIds.includes(item.id))
      : vocab;

  const filteredVocab = wordsByReviewMode.filter((item) => {
    const search = searchText.trim().toLowerCase();

    const matchesSection =
      selectedSection === ALL_SECTIONS || item.section === selectedSection;

    const matchesType = selectedType === ALL_TYPES || item.type === selectedType;

    const searchableText = [
      item.headword,
      item.meaning,
      item.type,
      item.section,
      item.usage,
      item.important,
      item.gender ?? "",
      item.plural ?? "",
      item.forms?.masculine ?? "",
      item.forms?.feminine ?? "",
      item.forms?.masculinePlural ?? "",
      item.forms?.femininePlural ?? "",
      item.conjugation?.je ?? "",
      item.conjugation?.tu ?? "",
      item.conjugation?.ilElleOn ?? "",
      item.conjugation?.nous ?? "",
      item.conjugation?.vous ?? "",
      item.conjugation?.ilsElles ?? "",
      ...(item.grammarNotes ?? []),
      ...(item.tags ?? []),
      ...item.examples.map((example) => `${example.fr} ${example.en}`),
      ...(item.confusion ?? []).map(
        (confusion) => `${confusion.word} ${confusion.meaning} ${confusion.note}`
      ),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = search.length === 0 || searchableText.includes(search);

    return matchesSection && matchesType && matchesSearch;
  });

  const hasWordsToShow = filteredVocab.length > 0;
  const word = filteredVocab[currentIndex] ?? vocab[0];
  const isCurrentWordHard = word ? hardWordIds.includes(word.id) : false;

  const activeFilterCount = [
    reviewMode === "hard",
    selectedSection !== ALL_SECTIONS,
    selectedType !== ALL_TYPES,
  ].filter(Boolean).length;

  useEffect(() => {
    loadHardWords();
  }, []);

  useEffect(() => {
    if (filteredVocab.length === 0 && currentIndex !== 0) {
      setCurrentIndex(0);
      setShowDetails(false);
      return;
    }

    if (filteredVocab.length > 0 && currentIndex >= filteredVocab.length) {
      setCurrentIndex(0);
      setShowDetails(false);
    }
  }, [currentIndex, filteredVocab.length]);

  async function loadHardWords() {
    try {
      const savedHardWords = await AsyncStorage.getItem(HARD_WORDS_STORAGE_KEY);
      if (savedHardWords) {
        setHardWordIds(JSON.parse(savedHardWords));
      }
    } catch (error) {
      console.log("Error loading hard words:", error);
    }
  }

  async function saveHardWords(updatedHardWords: string[]) {
    try {
      await AsyncStorage.setItem(
        HARD_WORDS_STORAGE_KEY,
        JSON.stringify(updatedHardWords)
      );
    } catch (error) {
      console.log("Error saving hard words:", error);
    }
  }

  function resetCard() {
    setCurrentIndex(0);
    setShowDetails(false);
  }

  function switchToAllWords() {
    setReviewMode("all");
    resetCard();
  }

  function switchToHardWords() {
    setReviewMode("hard");
    resetCard();
  }

  function handleSearchChange(text: string) {
    setSearchText(text);
    resetCard();
  }

  function handleSectionChange(section: string) {
    setSelectedSection(section);
    resetCard();
  }

  function handleTypeChange(type: string) {
    setSelectedType(type);
    resetCard();
  }

  function clearFilters() {
    setSearchText("");
    setSelectedSection(ALL_SECTIONS);
    setSelectedType(ALL_TYPES);
    setReviewMode("all");
    resetCard();
  }

  function goToPreviousWord() {
    if (!hasWordsToShow) return;
    setShowDetails(false);
    setCurrentIndex((prev) => (prev === 0 ? filteredVocab.length - 1 : prev - 1));
  }

  function goToNextWord() {
    if (!hasWordsToShow) return;
    setShowDetails(false);
    setCurrentIndex((prev) => (prev === filteredVocab.length - 1 ? 0 : prev + 1));
  }

  function markAsKnown() {
    if (!word) return;
    const updatedHardWords = hardWordIds.filter((id) => id !== word.id);
    setHardWordIds(updatedHardWords);
    saveHardWords(updatedHardWords);

    if (reviewMode === "hard" && updatedHardWords.length === 0) {
      resetCard();
      return;
    }
    goToNextWord();
  }

  function markAsHard() {
    if (!word) return;
    let updatedHardWords = hardWordIds;
    if (!hardWordIds.includes(word.id)) {
      updatedHardWords = [...hardWordIds, word.id];
    }
    setHardWordIds(updatedHardWords);
    saveHardWords(updatedHardWords);
    goToNextWord();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Modern App Header */}
        <View style={styles.headerCard}>
          <View>
            <Text style={styles.appTitle}>French Vocab</Text>
            <Text style={styles.subtitle}>TCF / TEF Flashcard Master</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{vocab.length}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={[styles.statBox, styles.statBoxActive]}>
              <Text style={[styles.statNumber, styles.statNumberActive]}>{filteredVocab.length}</Text>
              <Text style={styles.statLabel}>Target</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statNumber, hardWordIds.length > 0 && styles.statNumberHard]}>
                {hardWordIds.length}
              </Text>
              <Text style={styles.statLabel}>Hard</Text>
            </View>
          </View>
        </View>

        {/* Search Bar & Filter Toggle Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search terms, conjugations..."
              placeholderTextColor="#94a3b8"
              value={searchText}
              onChangeText={handleSearchChange}
            />
            {searchText.length > 0 && (
              <Pressable onPress={() => handleSearchChange("")} style={styles.clearSearchInputButton}>
                <Text style={styles.clearSearchInputText}>✕</Text>
              </Pressable>
            )}
          </View>

          <Pressable
            style={[styles.filterButton, showFilters && styles.activeFilterButton]}
            onPress={() => setShowFilters(!showFilters)}
          >
            <Text style={[styles.filterButtonText, showFilters && styles.activeFilterButtonText]}>
              Filters
            </Text>
            {activeFilterCount > 0 && (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* Expanded Filters Drawer */}
        {showFilters && (
          <View style={styles.filterPanel}>
            <View style={styles.filterPanelHeader}>
              <View>
                <Text style={styles.filterTitle}>Refine Deck</Text>
                <Text style={styles.filterSubtitle}>Isolate sections or weak words</Text>
              </View>
              <Pressable style={styles.clearButton} onPress={clearFilters}>
                <Text style={styles.clearButtonText}>Reset All</Text>
              </Pressable>
            </View>

            <Text style={styles.filterLabel}>Study Mode</Text>
            <View style={styles.chipGrid}>
              <Pressable
                style={[styles.filterChip, reviewMode === "all" && styles.activeChip]}
                onPress={switchToAllWords}
              >
                <Text style={[styles.filterChipText, reviewMode === "all" && styles.activeChipText]}>
                  All Vocabulary
                </Text>
              </Pressable>

              <Pressable
                style={[styles.filterChip, reviewMode === "hard" && styles.activeChip]}
                onPress={switchToHardWords}
              >
                <Text style={[styles.filterChipText, reviewMode === "hard" && styles.activeChipText]}>
                  Hard Words Only
                </Text>
              </Pressable>
            </View>

            <Text style={styles.filterLabel}>Word Classification</Text>
            <View style={styles.chipGrid}>
              {wordTypes.map((type) => (
                <Pressable
                  key={type}
                  style={[styles.filterChip, selectedType === type && styles.activeChip]}
                  onPress={() => handleTypeChange(type)}
                >
                  <Text style={[styles.filterChipText, selectedType === type && styles.activeChipText]}>
                    {type === ALL_TYPES ? type : makeTitle(type)}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.filterLabel}>Syllabus Units</Text>
            <View style={styles.chipGrid}>
              {sections.map((section) => (
                <Pressable
                  key={section}
                  style={[styles.sectionChip, selectedSection === section && styles.activeSectionChip]}
                  onPress={() => handleSectionChange(section)}
                >
                  <Text style={[styles.sectionChipText, selectedSection === section && styles.activeSectionChipText]}>
                    {section}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* Deck Status Tracker */}
        <View style={styles.resultRow}>
          <Text style={styles.resultText}>
            {hasWordsToShow
              ? `CARD ${currentIndex + 1} OF ${filteredVocab.length}`
              : "NO COMPATIBLE CARDS"}
          </Text>
          <Text style={styles.resultTextTag}>{selectedSection.toUpperCase()}</Text>
        </View>

        {/* Empty State vs Main Content Card */}
        {!hasWordsToShow ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No Cards Found</Text>
            <Text style={styles.emptyText}>
              No items fit your current filters or text search query. Clear selections to resume.
            </Text>
            <Pressable style={styles.emptyButton} onPress={clearFilters}>
              <Text style={styles.emptyButtonText}>Reset Active Filters</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={[styles.card, isCurrentWordHard && styles.cardHardBorder]}>
              <View style={styles.cardTopRow}>
                <View style={styles.pillGroup}>
                  <Text style={styles.sectionPill}>{word.section}</Text>
                  <Text style={styles.typePill}>{makeTitle(word.type)}</Text>
                </View>
                {isCurrentWordHard && (
                  <View style={styles.hardBadgeContainer}>
                    <Text style={styles.hardLabelText}>Review Flag</Text>
                  </View>
                )}
              </View>

              <Text style={styles.word}>{word.headword}</Text>
              <Text style={styles.meaningPreview}>{word.meaning}</Text>

              {!showDetails ? (
                <Pressable style={styles.tapHintContainer} onPress={() => setShowDetails(true)}>
                  <Text style={styles.tapHintTitle}>Tap Reveal for Deep Dive</Text>
                  <Text style={styles.tapHintBody}>
                    Includes sentence contextual usages, exact variations, full syntax structures, and critical common exceptions.
                  </Text>
                </Pressable>
              ) : (
                <View style={styles.detailsContainer}>
                  <View style={styles.divider} />
                  
                  <Text style={styles.label}>Contextual Usage</Text>
                  <Text style={styles.text}>{word.usage}</Text>

                  {word.conjugation && (
                    <>
                      <Text style={styles.label}>Present Conjugation</Text>
                      <View style={styles.grammarBox}>
                        {[
                          ["Je", word.conjugation.je],
                          ["Tu", word.conjugation.tu],
                          ["Il / Elle / On", word.conjugation.ilElleOn],
                          ["Nous", word.conjugation.nous],
                          ["Vous", word.conjugation.vous],
                          ["Ils / Elles", word.conjugation.ilsElles],
                        ].map(([label, value]) => (
                          <View key={label} style={styles.grammarLineRow}>
                            <Text style={styles.grammarLabel}>{label}</Text>
                            <Text style={styles.grammarValue}>{value}</Text>
                          </View>
                        ))}
                      </View>
                    </>
                  )}

                  {word.gender && (
                    <>
                      <Text style={styles.label}>Noun Properties</Text>
                      <View style={styles.grammarBox}>
                        <View style={styles.grammarLineRow}>
                          <Text style={styles.grammarLabel}>Gender</Text>
                          <Text style={styles.grammarValue}>{word.gender}</Text>
                        </View>
                        <View style={styles.grammarLineRow}>
                          <Text style={styles.grammarLabel}>Plural Form</Text>
                          <Text style={styles.grammarValue}>{word.plural ?? "—"}</Text>
                        </View>
                      </View>
                    </>
                  )}

                  {word.forms && (
                    <>
                      <Text style={styles.label}>Adjective Inflections</Text>
                      <View style={styles.grammarBox}>
                        <View style={styles.grammarLineRow}>
                          <Text style={styles.grammarLabel}>Masculine</Text>
                          <Text style={styles.grammarValue}>{word.forms.masculine}</Text>
                        </View>
                        <View style={styles.grammarLineRow}>
                          <Text style={styles.grammarLabel}>Feminine</Text>
                          <Text style={styles.grammarValue}>{word.forms.feminine}</Text>
                        </View>
                        <View style={styles.grammarLineRow}>
                          <Text style={styles.grammarLabel}>Masc. Plural</Text>
                          <Text style={styles.grammarValue}>{word.forms.masculinePlural}</Text>
                        </View>
                        <View style={styles.grammarLineRow}>
                          <Text style={styles.grammarLabel}>Fem. Plural</Text>
                          <Text style={styles.grammarValue}>{word.forms.femininePlural}</Text>
                        </View>
                      </View>
                    </>
                  )}

                  <Text style={styles.label}>Applied Examples</Text>
                  {word.examples.map((example, idx) => (
                    <View key={`${word.id}-ex-${idx}`} style={styles.exampleBox}>
                      <Text style={styles.french}>{example.fr}</Text>
                      <Text style={styles.english}>{example.en}</Text>
                    </View>
                  ))}

                  <Text style={styles.label}>Critical Exception Rule</Text>
                  <Text style={styles.text}>{word.important}</Text>

                  {word.grammarNotes && word.grammarNotes.length > 0 && (
                    <>
                      <Text style={styles.label}>Structural Grammar Notes</Text>
                      {word.grammarNotes.map((note, idx) => (
                        <View key={`${word.id}-note-${idx}`} style={styles.bulletRow}>
                          <Text style={styles.bulletPoint}>•</Text>
                          <Text style={styles.bulletText}>{note}</Text>
                        </View>
                      ))}
                    </>
                  )}

                  {word.confusion && word.confusion.length > 0 && (
                    <>
                      <Text style={styles.label}>False Friends / Distinctions</Text>
                      {word.confusion.map((item, idx) => (
                        <View key={`${word.id}-conf-${idx}`} style={styles.confusionBox}>
                          <Text style={styles.confusionFrench}>
                            {item.word} <Text style={styles.confusionFlipped}>➔ {item.meaning}</Text>
                          </Text>
                          <Text style={styles.confusionEnglish}>{item.note}</Text>
                        </View>
                      ))}
                    </>
                  )}
                </View>
              )}
            </View>

            {/* Sticky Action Interactions */}
            <Pressable
              style={[styles.showButton, showDetails && styles.showButtonActive]}
              onPress={() => setShowDetails(!showDetails)}
            >
              <Text style={styles.showButtonText}>
                {showDetails ? "Collapse Study Panel" : "Reveal Structural Learning"}
              </Text>
            </Pressable>

            {showDetails && (
              <View style={styles.practiceRow}>
                <Pressable style={styles.knowButton} onPress={markAsKnown}>
                  <Text style={styles.practiceButtonText}>Clear As Mastered</Text>
                </Pressable>

                <Pressable style={styles.hardButton} onPress={markAsHard}>
                  <Text style={styles.practiceButtonText}>Flag to Review</Text>
                </Pressable>
              </View>
            )}

            <View style={styles.buttonRow}>
              <Pressable style={styles.navButton} onPress={goToPreviousWord}>
                <Text style={styles.navButtonText}>← Previous Card</Text>
              </Pressable>

              <Pressable style={styles.navButton} onPress={goToNextWord}>
                <Text style={styles.navButtonText}>Next Card →</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0f172a", // Dark Slate Blue
  },
  container: {
    flexGrow: 1,
    backgroundColor: "#f8fafc", // Premium Crisp Off-White background
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  headerCard: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  appTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "500",
    marginTop: 2,
  },
  statsRow: {
    flexDirection: "row",
    gap: 6,
  },
  statBox: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: "center",
    minWidth: 54,
  },
  statBoxActive: {
    backgroundColor: "#312e81",
  },
  statNumber: {
    color: "#94a3b8",
    fontSize: 15,
    fontWeight: "700",
  },
  statNumberActive: {
    color: "#6366f1",
  },
  statNumberHard: {
    color: "#ef4444",
  },
  statLabel: {
    color: "#64748b",
    fontSize: 9,
    fontWeight: "700",
    textTransform: "uppercase",
    marginTop: 1,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  searchContainer: {
    flex: 1,
    position: "relative",
    justifyContent: "center",
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 14,
    paddingLeft: 16,
    paddingRight: 40,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0f172a",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
  },
  clearSearchInputButton: {
    position: "absolute",
    right: 14,
    padding: 4,
  },
  clearSearchInputText: {
    color: "#94a3b8",
    fontSize: 14,
    fontWeight: "600",
  },
  filterButton: {
    position: "relative",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 46,
  },
  activeFilterButton: {
    backgroundColor: "#0f172a",
    borderColor: "#0f172a",
  },
  filterButtonText: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "600",
  },
  activeFilterButtonText: {
    color: "#ffffff",
  },
  filterBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#ef4444",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadgeText: {
    color: "#ffffff",
    fontSize: 10,
    fontWeight: "800",
  },
  filterPanel: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
  },
  filterPanelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  filterSubtitle: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 1,
  },
  clearButton: {
    backgroundColor: "#f1f5f9",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  clearButtonText: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "600",
  },
  filterLabel: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    marginTop: 12,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  chipGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  filterChip: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  activeChip: {
    backgroundColor: "#4f46e5",
    borderColor: "#4f46e5",
  },
  filterChipText: {
    color: "#475569",
    fontWeight: "600",
    fontSize: 13,
  },
  activeChipText: {
    color: "#ffffff",
  },
  sectionChip: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  activeSectionChip: {
    backgroundColor: "#0f172a",
    borderColor: "#0f172a",
  },
  sectionChipText: {
    color: "#475569",
    fontWeight: "600",
    fontSize: 13,
  },
  activeSectionChipText: {
    color: "#ffffff",
  },
  resultRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    paddingHorizontal: 2,
  },
  resultText: {
    color: "#64748b",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  resultTextTag: {
    color: "#4f46e5",
    fontSize: 11,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
  },
  cardHardBorder: {
    borderColor: "#fecdd3",
    backgroundColor: "#fffbfa",
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  pillGroup: {
    flexDirection: "row",
    gap: 6,
  },
  sectionPill: {
    backgroundColor: "#e0e7ff",
    color: "#4338ca",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 11,
    fontWeight: "700",
  },
  typePill: {
    backgroundColor: "#f1f5f9",
    color: "#334155",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 11,
    fontWeight: "700",
  },
  hardBadgeContainer: {
    backgroundColor: "#ffe4e6",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  hardLabelText: {
    color: "#b91c1c",
    fontWeight: "700",
    fontSize: 11,
  },
  word: {
    color: "#0f172a",
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 6,
  },
  meaningPreview: {
    color: "#475569",
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 24,
  },
  tapHintContainer: {
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginTop: 20,
  },
  tapHintTitle: {
    color: "#4f46e5",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },
  tapHintBody: {
    color: "#64748b",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "500",
  },
  detailsContainer: {
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 20,
  },
  label: {
    color: "#0f172a",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 18,
    marginBottom: 8,
  },
  text: {
    color: "#334155",
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "500",
  },
  grammarBox: {
    backgroundColor: "#f8fafc",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    gap: 8,
  },
  grammarLineRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  grammarLabel: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "600",
  },
  grammarValue: {
    color: "#0f172a",
    fontSize: 14,
    fontWeight: "700",
  },
  exampleBox: {
    backgroundColor: "#f8fafc",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 8,
  },
  french: {
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 20,
    marginBottom: 2,
  },
  english: {
    color: "#64748b",
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "500",
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  bulletPoint: {
    color: "#4f46e5",
    fontSize: 15,
    marginRight: 6,
    fontWeight: "700",
  },
  bulletText: {
    color: "#334155",
    fontSize: 15,
    lineHeight: 22,
    flex: 1,
    fontWeight: "500",
  },
  confusionBox: {
    backgroundColor: "#fdf2f8",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#fbcfe8",
    marginBottom: 8,
  },
  confusionFrench: {
    color: "#9d174d",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 2,
  },
  confusionFlipped: {
    color: "#c2185b",
    fontWeight: "500",
  },
  confusionEnglish: {
    color: "#5c3d4e",
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "500",
  },
  showButton: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 14,
    marginTop: 14,
    alignItems: "center",
  },
  showButtonActive: {
    backgroundColor: "#312e81",
  },
  showButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
  practiceRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  knowButton: {
    backgroundColor: "#10b981",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    flex: 1,
  },
  hardButton: {
    backgroundColor: "#f43f5e",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    flex: 1,
  },
  practiceButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  navButton: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    flex: 1,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  navButtonText: {
    color: "#1e293b",
    fontSize: 14,
    fontWeight: "600",
  },
  emptyCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    alignItems: "center",
  },
  emptyTitle: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  emptyText: {
    color: "#64748b",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "500",
  },
  emptyButton: {
    backgroundColor: "#0f172a",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
