from django.shortcuts import render
from django.template import loader
from django.http import HttpResponse, FileResponse
from django.conf import settings
from django.views.decorators.csrf import csrf_protect

from random import sample

from . forms import PdfAccessForm
from . models import Personal, PROJECTS

# Create your views here.


# @xframe_options_exempt
def home(request):
    template = loader.get_template('base/home.html')
    bg1, bg2, bg3 = sample(range(1, 4), 3)
    context = {
        'bg1': bg1,
        'bg2': bg2,
        'bg3': bg3,
        'greeting': Personal.greeting,
        'intro': Personal.intro,
        'affiliations': Personal.affiliations,
        'outro': Personal.outro,
        'interest_title': Personal.interest_title,
        'interests': Personal.interests,
        'contact_text': Personal.contact_text,
        'projects': PROJECTS,        # ← new line
    }
    return HttpResponse(template.render(context, request))



def contact(request):
    return render(request, 'base/contact.html')

def parallax(request):
    return render(request, 'base/parallax.html')


@csrf_protect
def open_pdf(request):
    if request.method == 'POST':
        form = PdfAccessForm(request.POST)
        if form.is_valid():
            pdf_path = settings.BASE_DIR / 'static' / 'redacted_CV.pdf'
            with open(pdf_path, 'rb') as f:
                response = HttpResponse(f.read(), content_type='application/pdf')
                return FileResponse(open(pdf_path, 'rb'), content_type='application/pdf', filename='redacted_CV.pdf')
    else:
        form = PdfAccessForm()
    return render(request, 'base/open_cv.html', {'form': form})
