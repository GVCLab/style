LATEX = xelatex
FLAGS = -interaction=nonstopmode -halt-on-error -file-line-error

.PHONY: all pdf gvc gbu fourthree png clean
all: pdf
pdf: gvc gbu fourthree
gvc: main.pdf
gbu: main-gbu.pdf
fourthree: main-4x3.pdf main-gbu-4x3.pdf

THEME := $(wildcard *.sty assets/*)
main-4x3.pdf: main.tex
main-gbu-4x3.pdf: main-gbu.tex

main.pdf main-gbu.pdf main-4x3.pdf main-gbu-4x3.pdf: %.pdf: %.tex references.bib $(THEME)
	$(LATEX) $(FLAGS) $*.tex
	bibtex $*
	$(LATEX) $(FLAGS) $*.tex
	$(LATEX) $(FLAGS) $*.tex

png: pdf
	mkdir -p preview
	gs -q -dSAFER -dBATCH -dNOPAUSE -sDEVICE=png16m -r180 -sOutputFile=preview/gvc-%02d.png main.pdf
	gs -q -dSAFER -dBATCH -dNOPAUSE -sDEVICE=png16m -r180 -sOutputFile=preview/gbu-%02d.png main-gbu.pdf

clean:
	@for stem in main main-gbu main-4x3 main-gbu-4x3; do \
	  rm -f "$$stem-blx.bib" "$$stem.aux" "$$stem.bbl" "$$stem.bcf" "$$stem.blg" "$$stem.log" "$$stem.nav" "$$stem.out" "$$stem.run.xml" "$$stem.snm" "$$stem.toc" "$$stem.vrb"; \
	done
