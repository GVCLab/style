LATEX = xelatex
FLAGS = -interaction=nonstopmode -halt-on-error -file-line-error
PDF_DIR = docs/pdf
BUILD_DIR = .build/latex
STEMS = main main-gbu main-4x3 main-gbu-4x3
PDFS = $(addprefix $(PDF_DIR)/,$(addsuffix .pdf,$(STEMS)))
THEME := $(wildcard latex/*.sty latex/*.tex assets/*)

.PHONY: all latex html pptx pdf gvc gbu fourthree png clean
all: latex html pptx
latex: pdf
html:
	python3 scripts/build-html.py
pptx:
	node pptx/build.cjs
pdf: $(PDFS)
gvc: $(PDF_DIR)/main.pdf
gbu: $(PDF_DIR)/main-gbu.pdf
fourthree: $(PDF_DIR)/main-4x3.pdf $(PDF_DIR)/main-gbu-4x3.pdf

$(PDFS): $(PDF_DIR)/%.pdf: latex/%.tex latex/references.bib $(THEME)
	mkdir -p $(PDF_DIR) $(BUILD_DIR)
	$(LATEX) $(FLAGS) -output-directory=$(BUILD_DIR) latex/$*.tex
	cd $(BUILD_DIR) && BIBINPUTS=../../: bibtex $*
	$(LATEX) $(FLAGS) -output-directory=$(BUILD_DIR) latex/$*.tex
	$(LATEX) $(FLAGS) -output-directory=$(BUILD_DIR) latex/$*.tex
	cp $(BUILD_DIR)/$*.pdf $@

png: pdf
	mkdir -p .build/preview
	gs -q -dSAFER -dBATCH -dNOPAUSE -sDEVICE=png16m -r180 -sOutputFile=.build/preview/gvc-%02d.png $(PDF_DIR)/main.pdf
	gs -q -dSAFER -dBATCH -dNOPAUSE -sDEVICE=png16m -r180 -sOutputFile=.build/preview/gbu-%02d.png $(PDF_DIR)/main-gbu.pdf

clean:
	rm -rf $(BUILD_DIR) .build/preview
